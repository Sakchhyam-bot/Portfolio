from django.contrib import admin

from .models import Project, ProjectImage


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 1


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["title", "category", "period", "is_featured", "is_published", "order"]
    list_editable = ["is_featured", "is_published", "order"]
    list_filter = ["category", "is_featured", "is_published"]
    search_fields = ["title", "summary", "technologies"]
    prepopulated_fields = {"slug": ["title"]}
    inlines = [ProjectImageInline]
    fieldsets = [
        (None, {"fields": ["title", "slug", "category", "period", "summary", "thumbnail"]}),
        ("Visibility", {"fields": ["is_featured", "is_published", "order"]}),
        ("Links", {"fields": ["github_url", "live_url"]}),
        ("Details page", {"fields": [
            "overview", "problem", "implementation", "features", "challenges",
            "technologies", "code_excerpt", "code_excerpt_path",
        ]}),
    ]
