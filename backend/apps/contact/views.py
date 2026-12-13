import logging

from django.conf import settings
from django.core.mail import EmailMessage
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .models import ContactMessage
from .serializers import ContactMessageAdminSerializer, ContactMessageCreateSerializer

logger = logging.getLogger(__name__)

SUCCESS = {"detail": "Thanks for reaching out. Your message has been received."}


def notify_owner(message):
    """Email the site owner. A mail failure must never lose the saved message."""
    if not settings.CONTACT_NOTIFY_EMAIL:
        return
    body = (
        f"From: {message.name} <{message.email}>\n"
        f"Subject: {message.subject}\n\n{message.message}\n\n"
        f"Inbox: {settings.FRONTEND_URL}/dashboard"
    )
    try:
        EmailMessage(
            subject=f"[Portfolio] {message.subject}",
            body=body,
            to=[settings.CONTACT_NOTIFY_EMAIL],
            reply_to=[message.email],
        ).send()
    except Exception:
        logger.exception("Could not send notification for contact message %s", message.pk)


class ContactView(APIView):
    """Public contact form endpoint: validated, rate limited and stored."""

    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def post(self, request):
        serializer = ContactMessageCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        if data.pop("website", ""):
            # A bot filled the honeypot: answer normally, store nothing.
            return Response(SUCCESS, status=status.HTTP_201_CREATED)

        message = ContactMessage.objects.create(**data, ip_address=self.client_ip(request))
        notify_owner(message)
        return Response(SUCCESS, status=status.HTTP_201_CREATED)

    def client_ip(self, request):
        ident = ScopedRateThrottle().get_ident(request)
        return ident if ident and len(ident) <= 39 else None


class MessageViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """Inbox for the dashboard. Staff only; only the read flag is writable."""

    permission_classes = [IsAdminUser]
    serializer_class = ContactMessageAdminSerializer
    queryset = ContactMessage.objects.all()
    http_method_names = ["get", "patch", "delete", "head", "options"]

    def get_queryset(self):
        queryset = super().get_queryset()
        if self.action == "list" and self.request.query_params.get("unread") in ("1", "true"):
            queryset = queryset.filter(is_read=False)
        return queryset

    @action(detail=False)
    def stats(self, request):
        return Response({
            "total": ContactMessage.objects.count(),
            "unread": ContactMessage.objects.filter(is_read=False).count(),
        })
