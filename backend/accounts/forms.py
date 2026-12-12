"""Forms used by the Django admin to create and edit users."""

from django.contrib.auth.forms import BaseUserCreationForm, UserChangeForm

from accounts.models import User


class UserAdminCreationForm(BaseUserCreationForm):
    """Admin form to create a user: our fields plus password and confirmation.

    Based on Django's `BaseUserCreationForm` (the documented base for custom
    users), which validates and hashes the password.
    """

    class Meta:
        model = User
        fields = (
            "email",
            "first_name",
            "middle_name",
            "paternal_last_name",
            "maternal_last_name",
            "birth_date",
        )
        field_classes = {}


class UserAdminChangeForm(UserChangeForm):
    """Admin form to edit an existing user. The password is shown as a read-only hash."""

    class Meta:
        model = User
        fields = "__all__"
        field_classes = {}