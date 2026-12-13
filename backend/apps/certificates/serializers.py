from rest_framework import serializers

from apps.common.fields import LinesField

from .models import Certificate


class CertificateSerializer(serializers.ModelSerializer):
    category_label = serializers.CharField(source="get_category_display", read_only=True)
    skills = LinesField()

    class Meta:
        model = Certificate
        fields = [
            "id", "title", "issuer", "platform", "issued_on", "category", "category_label",
            "image", "document", "credential_id", "verify_url", "skills",
        ]
