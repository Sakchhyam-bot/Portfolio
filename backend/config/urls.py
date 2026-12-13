from django.conf import settings
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path, re_path
from django.views.static import serve

from apps.portfolio.views import sitemap

admin.site.site_header = "Portfolio administration"
admin.site.site_title = "Portfolio admin"
admin.site.index_title = "Content"


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path(settings.ADMIN_URL, admin.site.urls),
    path("healthz/", health),
    path("sitemap.xml", sitemap, name="sitemap"),
    path("api/", include("apps.portfolio.urls")),
    path("api/", include("apps.projects.urls")),
    path("api/", include("apps.certificates.urls")),
    path("api/", include("apps.contact.urls")),
    path("api/auth/", include("apps.accounts.urls")),
]

if settings.SERVE_MEDIA:
    urlpatterns += [
        re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT}),
    ]
