"""User model for Prometheus.

- Login is by email; there is no username.
- Accounts are never deleted: they change status (ACTIVE / INACTIVE / SUSPENDED).
- `is_active` is derived from `status` and the database enforces that they match.
"""
from datetime import date

from django.contrib.auth.base_user import AbstractBaseUser, BaseUserManager
from django.contrib.auth.models import PermissionsMixin
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q
from django.db.models.functions import Lower
from django.utils import timezone

MINIMUM_AGE = 18


def calculate_age(birth_date: date, today: date | None = None) -> int:
    """Return the age in full years on `today` (defaults to the current local date)."""
    today = today or timezone.localdate()
    had_birthday_this_year = (today.month, today.day) >= (birth_date.month, birth_date.day)
    return today.year - birth_date.year - (0 if had_birthday_this_year else 1)


def validate_minimum_age(birth_date: date) -> None:
    """Reject birth dates in the future or of users younger than MINIMUM_AGE."""
    today = timezone.localdate()
    if birth_date > today:
        raise ValidationError("La fecha de nacimiento no puede estar en el futuro.")
    if calculate_age(birth_date, today) < MINIMUM_AGE:
        raise ValidationError(f"Debes tener al menos {MINIMUM_AGE} años para registrarte.")


class UserStatus(models.TextChoices):
    """Lifecycle states of an account. Accounts are never deleted.

    INACTIVE and SUSPENDED differ in who can undo them:
    - INACTIVE: dormant or self-deactivated; the user can reactivate.
    - SUSPENDED: decided by staff (e.g. a policy violation); only staff can reactivate.

    Only ACTIVE users can log in: `User.is_active` is True only for ACTIVE.
    """
    
    ACTIVE = "ACTIVE", "Activo"
    INACTIVE = "INACTIVE", "Inactivo"
    SUSPENDED = "SUSPENDED", "Suspendido"


class Role(models.TextChoices):
    """Names of the default roles. Each one is a Django Group (created by a data migration)."""

    ADMIN = "admin", "Administrador"
    TEACHER = "teacher", "Docente"
    STUDENT = "student", "Estudiante"


class UserManager(BaseUserManager):
    """Manager for `User`, which logs in with email instead of a username.

    Replaces Django's default `UserManager`, which expects a username and would
    break `createsuperuser`. Emails are stored fully lowercase, and the lookup
    used during authentication ignores casing.
    """
    
    use_in_migrations = True

    @classmethod
    def normalize_email(cls, email: str | None) -> str:
        """Lowercase the whole address (Django's default only lowercases the domain)."""
        return (email or "").strip().lower()

    def get_by_natural_key(self, email: str) -> "User":
        """Used by authentication: makes login case-insensitive."""
        return self.get(email=self.normalize_email(email))

    def create_user(self, email: str, password: str | None = None, **extra_fields) -> "User":
        if not email:
            raise ValueError("El correo electrónico es obligatorio.")
        extra_fields.setdefault("is_staff", False)
        extra_fields.setdefault("is_superuser", False)
        user = self.model(email=self.normalize_email(email), **extra_fields)
        user.set_password(password)  # None -> unusable password
        user.save(using=self._db)
        return user

    def create_superuser(self, email: str, password: str | None = None, **extra_fields) -> "User":
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        if extra_fields.get("is_staff") is not True:
            raise ValueError("Un superusuario debe tener is_staff=True.")
        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Un superusuario debe tener is_superuser=True.")
        return self.create_user(email, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    """A person using Prometheus: student, teacher or admin (roles are Django Groups).

    - Identified by email (`USERNAME_FIELD`); there is no username.
    - Stores the full legal name in Mexican format (both last names required),
      because official documents may be issued with it.
    - Only adults (18+) can register.
    - Never deleted: change `status` with `set_status()`. `is_active` mirrors
      `status`, and database constraints keep both, plus the lowercase email,
      consistent.
    """
    
    email = models.EmailField("correo electrónico", unique=True)
    first_name = models.CharField("nombre", max_length=150)
    middle_name = models.CharField("segundo nombre", max_length=150, blank=True)
    paternal_last_name = models.CharField("apellido paterno", max_length=150)
    maternal_last_name = models.CharField("apellido materno", max_length=150)
    birth_date = models.DateField("fecha de nacimiento", validators=[validate_minimum_age])

    status = models.CharField(
        "estado", max_length=20, choices=UserStatus.choices, default=UserStatus.ACTIVE
    )
    status_changed_at = models.DateTimeField("último cambio de estado", default=timezone.now)
    # Derived from `status`. Not editable by hand: use set_status().
    is_active = models.BooleanField("activo", default=True, editable=False)
    is_staff = models.BooleanField("acceso al panel de administración", default=False)
    date_joined = models.DateTimeField("fecha de registro", default=timezone.now)

    objects = UserManager()

    EMAIL_FIELD = "email"
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["first_name", "paternal_last_name", "maternal_last_name", "birth_date"]

    class Meta:
        verbose_name = "usuario"
        verbose_name_plural = "usuarios"
        constraints = [
            models.CheckConstraint(
                condition=(
                    Q(status=UserStatus.ACTIVE, is_active=True)
                    | (~Q(status=UserStatus.ACTIVE) & Q(is_active=False))
                ),
                name="user_is_active_matches_status",
            ),
            models.CheckConstraint(
                condition=Q(email=Lower("email")),
                name="user_email_is_lowercase",
            ),
        ]

    def __str__(self) -> str:
        return self.email

    def clean(self) -> None:
        super().clean()
        self.email = type(self).objects.normalize_email(self.email)

    def save(self, *args, **kwargs) -> None:
        self.email = type(self).objects.normalize_email(self.email)
        self.is_active = self.status == UserStatus.ACTIVE
        update_fields = kwargs.get("update_fields")
        if update_fields is not None and "status" in update_fields:
            kwargs["update_fields"] = {*update_fields, "is_active"}
        super().save(*args, **kwargs)

    def set_status(self, new_status: str, *, save: bool = True) -> None:
        """The only supported way to change a user's status."""
        if new_status not in UserStatus.values:
            raise ValueError(f"Estado no válido: {new_status}")
        self.status = new_status
        self.is_active = new_status == UserStatus.ACTIVE
        self.status_changed_at = timezone.now()
        if save:
            self.save(update_fields=["status", "is_active", "status_changed_at"])

    @property
    def full_legal_name(self) -> str:
        """Full legal name as it should appear on official documents."""
        parts = [self.first_name, self.middle_name, self.paternal_last_name, self.maternal_last_name]
        return " ".join(part.strip() for part in parts if part and part.strip())

    @property
    def age(self) -> int | None:
        return calculate_age(self.birth_date) if self.birth_date else None

    def get_full_name(self) -> str:
        return self.full_legal_name

    def get_short_name(self) -> str:
        return self.first_name
