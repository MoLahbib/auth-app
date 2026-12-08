import json

from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.db import IntegrityError
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST
from .validators import validate_registration


def read_json(request):
    try:
        return json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return {}


def user_data(user):
    return {"name": user.first_name, "email": user.email}


@require_GET
@ensure_csrf_cookie
def csrf(request):
    return JsonResponse({"ok": True})


@require_POST
def register(request):
    cleaned, errors = validate_registration(read_json(request))
    if errors:
        return JsonResponse({"errors": errors}, status=400)

    try:
        user = User.objects.create_user(
            username=cleaned["email"],
            email=cleaned["email"],
            password=cleaned["password"],
            first_name=cleaned["name"],
        )
    except IntegrityError:
        return JsonResponse(
            {"errors": {"email": "Diese E-Mail-Adresse ist schon registriert."}},
            status=400,
        )

    login(request, user)
    return JsonResponse({"user": user_data(user)}, status=201)


@require_POST
def login_view(request):
    data = read_json(request)
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    user = authenticate(request, username=email, password=password)
    if user is None:
        return JsonResponse({"error": "E-Mail oder Passwort ist falsch."}, status=401)

    login(request, user)
    return JsonResponse({"user": user_data(user)})


@require_POST
def logout_view(request):
    logout(request)
    return JsonResponse({"ok": True})


@require_GET
def me(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Nicht angemeldet."}, status=401)
    return JsonResponse({"user": user_data(request.user)})
