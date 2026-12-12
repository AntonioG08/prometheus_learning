"""Django admin configuration for users."""

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin

from accounts.forms import UserAdminCreationForm, UserAdminChangeForm
from accounts.models import User
from accounts.services.registration import assign_default_role


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    """Django's `UserAdmin` adapted to our User: email login, legal name and status."""

    form = UserAdminChangeForm
    add_form = UserAdminCreationForm

    list_display = ("email", "full_name", "status", "is_staff", "date_joined")
    list_filter = ("status", "is_staff", "is_superuser", "groups")
    search_fields = (
        "email",
        "first_name",
        "middle_name",
        "paternal_last_name",
        "maternal_last_name",
    )
    ordering = ("email",)
    readonly_fields = ("is_active", "status_changed_at", "last_login", "date_joined")
    filter_horizontal = ("groups", "user_permissions")

    fieldsets = (
        (None, {"fields": ("email", "password")}),
        (
            "Datos personales",
            {
                "fields": (
                    "first_name",
                    "middle_name",
                    "paternal_last_name",
                    "maternal_last_name",
                    "birth_date",
                )
            },
        ),
        ("Estado de la cuenta", {"fields": ("status", "is_active", "status_changed_at")}),
        ("Roles y permisos", {"fields": ("is_staff", "is_superuser", "groups", "user_permissions")}),
        ("Fechas", {"fields": ("last_login", "date_joined")}),
    )
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "email",
                    "first_name",
                    "middle_name",
                    "paternal_last_name",
                    "maternal_last_name",
                    "birth_date",
                    "password1",
                    "password2",
                ),
            },
        ),
    )

    @admin.display(description="nombre completo", ordering="paternal_last_name")
    def full_name(self, obj: User) -> str:
        return obj.full_legal_name
    
    def save_model(self, request, obj: User, form, change: bool) -> None:
        """Route status changes through set_status() so status_changed_at is updated,
        and give new users the default role, same as self-registration."""
        if change and "status" in form.changed_data:
            obj.set_status(obj.status, save=False)
        super().save_model(request, obj, form, change)
        if not change:
            assign_default_role(obj)
