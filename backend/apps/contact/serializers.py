from rest_framework import serializers

from .models import ContactMessage


class ContactMessageCreateSerializer(serializers.ModelSerializer):
    # Honeypot: hidden from people, filled in by naive bots.
    website = serializers.CharField(required=False, allow_blank=True, write_only=True, max_length=200)

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "subject", "message", "website"]
        extra_kwargs = {
            "name": {"min_length": 2},
            "subject": {"min_length": 3},
            "message": {"min_length": 10, "max_length": 5000},
        }

    def validate_subject(self, value):
        if "\n" in value or "\r" in value:
            raise serializers.ValidationError("The subject must be a single line.")
        return value

    def validate_message(self, value):
        if value.lower().count("http") > 3:
            raise serializers.ValidationError("Please include at most three links.")
        return value


class ContactMessageAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "subject", "message", "is_read", "created_at"]
        read_only_fields = ["id", "name", "email", "subject", "message", "created_at"]
