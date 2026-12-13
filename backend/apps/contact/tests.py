from django.contrib.auth import get_user_model
from django.core import mail
from django.core.cache import cache
from django.test import override_settings
from rest_framework.test import APITestCase

from .models import ContactMessage

VALID = {
    "name": "Asha Recruiter",
    "email": "asha@example.com",
    "subject": "Internship opening",
    "message": "We have an opening for a backend intern and liked your projects.",
}


@override_settings(
    CACHES={"default": {"BACKEND": "django.core.cache.backends.locmem.LocMemCache"}},
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
    CONTACT_NOTIFY_EMAIL="owner@example.com",
)
class ContactApiTests(APITestCase):
    def setUp(self):
        cache.clear()

    def test_valid_message_is_saved_and_notified(self):
        response = self.client.post("/api/contact/", VALID, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].reply_to, ["asha@example.com"])

    def test_invalid_input_is_rejected(self):
        for field, value in [("email", "not-an-email"), ("message", "short"), ("name", ""), ("subject", "a\nb")]:
            response = self.client.post("/api/contact/", {**VALID, field: value}, format="json")
            self.assertEqual(response.status_code, 400, field)
            self.assertIn(field, response.data)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_honeypot_submissions_are_dropped_silently(self):
        response = self.client.post("/api/contact/", {**VALID, "website": "http://spam.example"}, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_rate_limit(self):
        statuses = [self.client.post("/api/contact/", VALID, format="json").status_code for _ in range(6)]
        self.assertEqual(statuses, [201] * 5 + [429])


@override_settings(CACHES={"default": {"BACKEND": "django.core.cache.backends.locmem.LocMemCache"}})
class InboxApiTests(APITestCase):
    def setUp(self):
        cache.clear()
        User = get_user_model()
        User.objects.create_user("owner", password="a-long-test-password", is_staff=True)
        User.objects.create_user("visitor", password="a-long-test-password")
        self.message = ContactMessage.objects.create(**VALID)

    def login(self, username):
        return self.client.post(
            "/api/auth/token/", {"username": username, "password": "a-long-test-password"}, format="json"
        )

    def test_inbox_requires_staff_token(self):
        self.assertEqual(self.client.get("/api/admin/messages/").status_code, 401)
        self.assertEqual(self.login("visitor").status_code, 401)

    def test_staff_can_read_mark_and_delete(self):
        token = self.login("owner").data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")

        self.assertEqual(self.client.get("/api/admin/messages/").data["count"], 1)
        self.assertEqual(self.client.get("/api/admin/messages/stats/").data, {"total": 1, "unread": 1})

        url = f"/api/admin/messages/{self.message.pk}/"
        response = self.client.patch(url, {"is_read": True, "message": "tampered"}, format="json")
        self.assertTrue(response.data["is_read"])
        self.assertEqual(response.data["message"], VALID["message"])
        self.assertEqual(self.client.delete(url).status_code, 204)


class PublicApiTests(APITestCase):
    def test_public_endpoints(self):
        for url in ["/api/site/", "/api/projects/", "/api/certificates/", "/sitemap.xml", "/healthz/"]:
            self.assertEqual(self.client.get(url).status_code, 200, url)
        self.assertEqual(self.client.get("/api/projects/does-not-exist/").status_code, 404)
        self.assertEqual(self.client.post("/api/projects/", {}, format="json").status_code, 405)
