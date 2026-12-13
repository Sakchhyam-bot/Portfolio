from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Certificate
from .serializers import CertificateSerializer


class CertificateListView(generics.ListAPIView):
    """Published certificates. Filter: ?category=."""

    permission_classes = [AllowAny]
    serializer_class = CertificateSerializer

    def get_queryset(self):
        queryset = Certificate.objects.filter(is_published=True)
        category = self.request.query_params.get("category")
        if category in Certificate.Category.values:
            queryset = queryset.filter(category=category)
        return queryset
