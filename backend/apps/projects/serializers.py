from rest_framework import serializers

from apps.common.fields import LinesField

from .models import Project, ProjectImage


class ProjectImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectImage
        fields = ["id", "image", "caption"]


class ProjectListSerializer(serializers.ModelSerializer):
    category_label = serializers.CharField(source="get_category_display", read_only=True)
    technologies = LinesField()

    class Meta:
        model = Project
        fields = [
            "slug", "title", "category", "category_label", "period", "summary",
            "technologies", "thumbnail", "github_url", "live_url", "is_featured",
        ]


class ProjectDetailSerializer(ProjectListSerializer):
    features = LinesField()
    images = ProjectImageSerializer(many=True, read_only=True)

    class Meta(ProjectListSerializer.Meta):
        fields = ProjectListSerializer.Meta.fields + [
            "overview", "problem", "implementation", "features", "challenges",
            "code_excerpt", "code_excerpt_path", "images", "updated_at",
        ]
