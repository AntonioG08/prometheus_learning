"""Authentication endpoints. Login, refresh and logout come from SimpleJWT (see urls.py)."""

from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.request import Request
from rest_framework.response import Response

from accounts.serializers import RegisterSerializer, UserSerializer


class RegisterView(generics.CreateAPIView):
    """Create an account. Returns the new profile; logging in is a separate step."""

    serializer_class = RegisterSerializer
    permission_classes = (AllowAny,)
    # No authentication: an expired token sent by the client must not block registration.
    authentication_classes = ()

    def create(self, request: Request, *args, **kwargs) -> Response:
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)