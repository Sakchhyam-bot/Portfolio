from django.contrib import admin

from .models import Achievement, SiteProfile, Skill, SkillCategory, SocialLink, TimelineEntry


@admin.register(SiteProfile)
class SiteProfileAdmin(admin.ModelAdmin):
    fieldsets = [
        ("Introduction", {"fields": ["full_name", "headline", "intro", "focus", "location", "photo"]}),
        ("Availability", {"fields": ["availability", "availability_note"]}),
        ("About page", {"fields": ["about_lead", "about", "goals"]}),
        ("Resume and contact", {"fields": ["resume", "email"]}),
        ("Search engines", {"fields": ["meta_description"]}),
    ]

    def has_add_permission(self, request):
        return not SiteProfile.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(SocialLink)
class SocialLinkAdmin(admin.ModelAdmin):
    list_display = ["platform", "handle", "url", "order", "is_active"]
    list_editable = ["order", "is_active"]


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "order"]
    list_editable = ["order"]
    inlines = [SkillInline]


@admin.register(TimelineEntry)
class TimelineEntryAdmin(admin.ModelAdmin):
    list_display = ["title", "kind", "organization", "period", "order"]
    list_editable = ["order"]
    list_filter = ["kind"]


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ["title", "issuer", "date", "order"]
    list_editable = ["order"]
