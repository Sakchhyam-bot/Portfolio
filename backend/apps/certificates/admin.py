from django.contrib import admin

from .models import Certificate


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ["title", "issuer", "platform", "issued_on", "category", "is_published", "order"]
    list_editable = ["is_published", "order"]
    list_filter = ["category", "platform"]
    search_fields = ["title", "issuer", "credential_id"]
