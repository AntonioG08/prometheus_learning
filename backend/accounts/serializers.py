"""Serializers for the accounts API."""

from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import serializers

from accounts.models import User
from accounts.services.registration import register_user


class RegisterSerializer(serializers.ModelSerializer):
    """Input for creating an account. The password is write-only and validated
    with Django's password validators (length, common passwords, similarity)."""

    # Declared explicitly to replace DRF's automatic case-sensitive uniqueness check.
    email = serializers.EmailField(max_length=254)
    password = serializers.CharField(
        write_only=True, trim_whitespace=False, style={"input_type": "password"}
    )

    class Meta:
        model = User
        fields = (
            "email",
            "password",
            "first_name",
            "middle_name",
            "paternal_last_name",
            "maternal_last_name",
            "birth_date",
        )

    def validate_email(self, value: str) -> str:
        email = User.objects.normalize_email(value)
        if User.objects.filter(email=email).exists():
            raise serializers.ValidationError("Ya existe una cuenta con este correo electrónico.")
        return email

    def validate(self, attrs: dict) -> dict:
        profile = {key: value for key, value in attrs.items() if key != "password"}
        try:
            validate_password(attrs["password"], user=User(**profile))
        except DjangoValidationError as error:
            raise serializers.ValidationError({"password": list(error.messages)})
        return attrs

    def create(self, validated_data: dict) -> User:
        return register_user(**validated_data)


class UserSerializer(serializers.ModelSerializer):
    """The authenticated user's profile. Only names and birth date can be updated."""

    full_legal_name = serializers.CharField(read_only=True)
    age = serializers.IntegerField(read_only=True)
    roles = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = (
            "email",
            "first_name",
            "middle_name",
            "paternal_last_name",
            "maternal_last_name",
            "full_legal_name",
            "birth_date",
            "age",
            "status",
            "roles",
            "date_joined",
            "last_login",
        )
        read_only_fields = ("email", "status", "date_joined", "last_login")

    def get_roles(self, user: User) -> list[str]:
        return sorted(user.groups.values_list("name", flat=True))
