from django.db.models import Q
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Project
from .serializers import ProjectDetailSerializer, ProjectListSerializer


class ProjectListView(generics.ListAPIView):
    """Published projects. Filters: ?category=, ?featured=true, ?search=."""

    permission_classes = [AllowAny]
    serializer_class = ProjectListSerializer

    def get_queryset(self):
        queryset = Project.objects.filter(is_published=True)
        params = self.request.query_params

        category = params.get("category")
        if category in Project.Category.values:
            queryset = queryset.filter(category=category)
        if params.get("featured", "").lower() in ("1", "true"):
            queryset = queryset.filter(is_featured=True)
        search = params.get("search", "").strip()[:80]
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(summary__icontains=search)
                | Q(technologies__icontains=search)
            )
        return queryset


class ProjectDetailView(generics.RetrieveAPIView):
    permission_classes = [AllowAny]
    serializer_class = ProjectDetailSerializer
    lookup_field = "slug"
    queryset = Project.objects.filter(is_published=True).prefetch_related("images")
