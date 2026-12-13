from xml.sax.saxutils import escape

from django.conf import settings
from django.http import HttpResponse
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.projects.models import Project

from .models import Achievement, SiteProfile, SkillCategory, SocialLink, TimelineEntry
from .serializers import (
    AchievementSerializer,
    SiteProfileSerializer,
    SkillCategorySerializer,
    SocialLinkSerializer,
    TimelineEntrySerializer,
)


class SiteView(APIView):
    """Everything the shared layout needs, in one request."""

    permission_classes = [AllowAny]

    def get(self, request):
        context = {"request": request}
        profile = SiteProfile.load()
        return Response({
            "profile": SiteProfileSerializer(profile, context=context).data if profile else None,
            "socials": SocialLinkSerializer(SocialLink.objects.filter(is_active=True), many=True).data,
            "skills": SkillCategorySerializer(
                SkillCategory.objects.prefetch_related("skills"), many=True
            ).data,
            "timeline": TimelineEntrySerializer(TimelineEntry.objects.all(), many=True).data,
            "achievements": AchievementSerializer(Achievement.objects.all(), many=True).data,
        })


STATIC_ROUTES = ["", "about", "projects", "skills", "certificates", "resume", "contact"]


def sitemap(request):
    """XML sitemap of the React routes. The frontend host proxies /sitemap.xml here."""
    paths = STATIC_ROUTES + [
        f"projects/{slug}"
        for slug in Project.objects.filter(is_published=True).values_list("slug", flat=True)
    ]
    urls = "".join(
        f"<url><loc>{escape(f'{settings.FRONTEND_URL}/{path}')}</loc></url>" for path in paths
    )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>'
    )
    return HttpResponse(xml, content_type="application/xml")
