"""Use cases for creating accounts."""

from django.contrib.auth.models import Group
from django.db import transaction

from accounts.models import Role, User


def assign_default_role(user: User) -> None:
    """Every account is a student by default (a teacher is also a student)."""
    user.groups.add(Group.objects.get(name=Role.STUDENT))


@transaction.atomic
def register_user(*, email: str, password: str, **profile) -> User:
    """Create an account with the default role.

    Runs in a transaction: if assigning the role fails, the user is not created.
    """
    user = User.objects.create_user(email=email, password=password, **profile)
    assign_default_role(user)
    return user
