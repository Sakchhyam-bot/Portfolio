from django.urls import include, path
from rest_framework.routers import SimpleRouter

from .views import ContactView, MessageViewSet

router = SimpleRouter()
router.register("admin/messages", MessageViewSet, basename="message")

urlpatterns = [
    path("contact/", ContactView.as_view(), name="contact"),
    path("", include(router.urls)),
]
