"""Endpoints for the authenticated user's own profile."""

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from accounts.models import User
from accounts.serializers import UserSerializer


class MeView(generics.RetrieveUpdateAPIView):
    """GET and PATCH the authenticated user's profile. PUT is disabled."""

    serializer_class = UserSerializer
    permission_classes = (IsAuthenticated,)
    http_method_names = ("get", "patch", "head", "options")

    def get_object(self) -> User:
        return self.request.user