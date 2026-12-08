import json

from django.contrib.auth.models import User
from django.test import TestCase

class AuthApiTests(TestCase):
    def post(self, url, data):
        return self.client.post(url, json.dumps(data), content_type="application/json")

    def register(self, email="mo@gmail.com", password="25082025Mar"):
        return self.post(
            "/api/register", {"name": "Mo", "email": email, "password": password}
        )

    def test_register_creates_user_and_logs_in(self):
        res = self.register()
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.json()["user"]["name"], "Mo")
        user = User.objects.get(username="mo@gmail.com")
        self.assertNotEqual(user.password, "25082025Mar")
        self.assertEqual(self.client.get("/api/me").status_code, 200)

    def test_register_with_existing_email_fails(self):
        self.register()
        self.client.logout()
        res = self.register(email="MO@gmail.com")
        self.assertEqual(res.status_code, 400)
        self.assertIn("schon registriert", res.json()["errors"]["email"])

    def test_register_validates_input(self):
        res = self.post("/api/register", {"name": "", "email": "mo.gmail.com", "password": "123"})
        self.assertEqual(res.status_code, 400)
        self.assertEqual(set(res.json()["errors"]), {"name", "email", "password"})

    def test_login_logout_flow(self):
        self.register()
        self.client.logout()
        self.assertEqual(self.client.get("/api/me").status_code, 401)
        res = self.post("/api/login", {"email": "mo@gmail.com", "password": "25082025Mar"})
        self.assertEqual(res.status_code, 200)
        self.assertEqual(self.client.get("/api/me").json()["user"]["email"], "mo@gmail.com")
        self.post("/api/logout", {})
        self.assertEqual(self.client.get("/api/me").status_code, 401)

    def test_login_with_wrong_password(self):
        self.register()
        self.client.logout()
        res = self.post("/api/login", {"email": "mo@gmail.com", "password": "25082025mar"})
        self.assertEqual(res.status_code, 401)
        self.assertEqual(res.json()["error"], "E-Mail oder Passwort ist falsch.")