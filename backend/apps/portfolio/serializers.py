from rest_framework import serializers

from .models import Achievement, SiteProfile, SkillCategory, SocialLink, TimelineEntry


class SiteProfileSerializer(serializers.ModelSerializer):
    availability_label = serializers.CharField(source="get_availability_display", read_only=True)

    class Meta:
        model = SiteProfile
        fields = [
            "full_name", "headline", "intro", "focus", "location",
            "availability", "availability_label", "availability_note",
            "about_lead", "about", "goals", "photo", "resume", "email",
            "meta_description", "updated_at",
        ]


class SocialLinkSerializer(serializers.ModelSerializer):
    label = serializers.CharField(source="get_platform_display", read_only=True)

    class Meta:
        model = SocialLink
        fields = ["platform", "label", "handle", "url"]


class SkillCategorySerializer(serializers.ModelSerializer):
    skills = serializers.SlugRelatedField(many=True, read_only=True, slug_field="name")

    class Meta:
        model = SkillCategory
        fields = ["name", "description", "skills"]


class TimelineEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = TimelineEntry
        fields = ["id", "kind", "title", "organization", "period", "description"]


class AchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Achievement
        fields = ["id", "title", "issuer", "date", "description", "url"]
