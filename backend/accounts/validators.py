from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.validators import validate_email


def validate_registration(data):
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))
    errors = {}

    if not name:
        errors["name"] = "Bitte gib deinen Namen ein."
    elif len(name) > 150:
        errors["name"] = "Der Name darf höchstens 150 Zeichen lang sein."

    if not email:
        errors["email"] = "Bitte gib deine E-Mail-Adresse ein."
    else:
        try:
            validate_email(email)
        except ValidationError:
            errors["email"] = "Bitte gib eine gültige E-Mail-Adresse ein."

    if "email" not in errors and User.objects.filter(username=email).exists():
        errors["email"] = "Diese E-Mail-Adresse ist schon registriert."

    if not password:
        errors["password"] = "Bitte gib ein Passwort ein."
    else:
        try:
            validate_password(password, user=User(username=email, first_name=name))
        except ValidationError as e:
            errors["password"] = " ".join(e.messages)

    cleaned = {"name": name, "email": email, "password": password}
    return cleaned, errors
