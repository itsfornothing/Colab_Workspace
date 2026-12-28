from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import TestCase, override_settings
from django.utils import timezone
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from accounts.models import UserProfile

from .models import SecurityEvent, TokenBlacklist, UserSession

User = get_user_model()


@override_settings(EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
class UserAuthAPITests(TestCase):
    def setUp(self):
        cache.clear()
        self.client = APIClient()
        self.password = "StrongPass123!"
        self.user = User.objects.create_user(
            email="alice@example.com",
            username="alice",
            full_name="Alice Tester",
            password=self.password,
        )

    def _login(self, email="alice@example.com", password=None) -> dict:
        resp = self.client.post(
            "/api/auth/login/",
            {"email": email, "password": password or self.password},
            format="json",
        )
        self.assertEqual(resp.status_code, 200, resp.data)
        return resp.data

    def _auth_client(self, access_token: str) -> APIClient:
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f"Bearer {access_token}")
        return client

    # ------------------------------------------------------------------ #
    # Health                                                              #
    # ------------------------------------------------------------------ #

    def test_health_endpoint_returns_ok(self):
        resp = self.client.get("/health/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json(), {"status": "ok"})

    # ------------------------------------------------------------------ #
    # POST /api/auth/register/                                            #
    # ------------------------------------------------------------------ #

    def test_register_success_creates_user_and_profile(self):
        resp = self.client.post(
            "/api/auth/register/",
            {
                "username": "bob_dev",
                "email": "Bob.Dev@Example.com",
                "full_name": "Bob Developer",
                "password": "SecurePassword123!",
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertIn("user_id", resp.data)

        created = User.objects.get(email="bob.dev@example.com")
        self.assertEqual(created.username, "bob_dev")
        self.assertTrue(created.check_password("SecurePassword123!"))
        profile = UserProfile.objects.get(user=created)
        self.assertEqual(profile.online_status, "offline")
        self.assertEqual(profile.timezone, "UTC")
        self.assertEqual(profile.locale, "en")

    def test_register_auto_generates_unique_username_when_omitted(self):
        resp1 = self.client.post(
            "/api/auth/register/",
            {
                "email": "charlie.smith@example.com",
                "full_name": "Charlie One",
                "password": "SecurePassword123!",
            },
            format="json",
        )
        self.assertEqual(resp1.status_code, 201, resp1.data)
        user1 = User.objects.get(email="charlie.smith@example.com")
        self.assertEqual(user1.username, "charlie_smith")

        resp2 = self.client.post(
            "/api/auth/register/",
            {
                "email": "charlie_smith@other.com",
                "full_name": "Charlie Two",
                "password": "SecurePassword123!",
            },
            format="json",
        )
        self.assertEqual(resp2.status_code, 201, resp2.data)
        user2 = User.objects.get(email="charlie_smith@other.com")
        self.assertEqual(user2.username, "charlie_smith1")

    def test_register_validation_and_duplicate_checks(self):
        missing = self.client.post(
            "/api/auth/register/",
            {"email": "new@example.com", "password": "SecurePassword123!"},
            format="json",
        )
        self.assertEqual(missing.status_code, 400)

        short_pw = self.client.post(
            "/api/auth/register/",
            {
                "username": "shortpw",
                "email": "short@example.com",
                "full_name": "Short Pw",
                "password": "short",
            },
            format="json",
        )
        self.assertEqual(short_pw.status_code, 400)

        dup_email = self.client.post(
            "/api/auth/register/",
            {
                "username": "alice_dup",
                "email": "alice@example.com",
                "full_name": "Alice Dup",
                "password": "SecurePassword123!",
            },
            format="json",
        )
        self.assertEqual(dup_email.status_code, 400)

        dup_username = self.client.post(
            "/api/auth/register/",
            {
                "username": "alice",
                "email": "different@example.com",
                "full_name": "Alice Name Dup",
                "password": "SecurePassword123!",
            },
            format="json",
        )
        self.assertEqual(dup_username.status_code, 400)

    # ------------------------------------------------------------------ #
    # POST /api/auth/login/                                               #
    # ------------------------------------------------------------------ #

    def test_login_success_returns_jwt_and_creates_session(self):
        resp = self.client.post(
            "/api/auth/login/",
            {"email": "ALICE@EXAMPLE.COM", "password": self.password},
            format="json",
        )
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertIn("access", resp.data)
        self.assertIn("refresh", resp.data)
        self.assertEqual(resp.data["user"]["id"], str(self.user.id))
        self.assertEqual(resp.data["user"]["email"], "alice@example.com")
        self.assertEqual(resp.data["user"]["username"], "alice")
        self.assertEqual(resp.data["user"]["full_name"], "Alice Tester")
        self.assertTrue(UserSession.objects.filter(user=self.user).exists())
        self.assertTrue(SecurityEvent.objects.filter(user=self.user, event_type="login").exists())

    def test_login_missing_or_invalid_credentials(self):
        missing = self.client.post("/api/auth/login/", {"email": "alice@example.com"}, format="json")
        self.assertEqual(missing.status_code, 400)

        invalid = self.client.post(
            "/api/auth/login/",
            {"email": "alice@example.com", "password": "WrongPassword!"},
            format="json",
        )
        self.assertEqual(invalid.status_code, 401)
        self.assertEqual(invalid.data["error"], "Invalid credentials.")

    def test_login_rate_limits_after_ten_failed_attempts(self):
        for _ in range(10):
            resp = self.client.post(
                "/api/auth/login/",
                {"email": "alice@example.com", "password": "WrongPassword!"},
                format="json",
            )
            self.assertEqual(resp.status_code, 401)

        locked = self.client.post(
            "/api/auth/login/",
            {"email": "alice@example.com", "password": self.password},
            format="json",
        )
        self.assertEqual(locked.status_code, 429)

    # ------------------------------------------------------------------ #
    # GET /api/auth/validate/ (Nginx auth_request)                        #
    # ------------------------------------------------------------------ #

    def test_validate_token_rejects_missing_or_invalid_header(self):
        self.assertEqual(self.client.get("/api/auth/validate/").status_code, 401)

        bad_client = self._auth_client("not.a.valid.jwt")
        self.assertEqual(bad_client.get("/api/auth/validate/").status_code, 401)

    def test_validate_token_returns_200_and_headers_on_miss_and_cache_hit(self):
        tokens = self._login()
        access = tokens["access"]
        auth_client = self._auth_client(access)

        # Cache miss -> validates JWT, populates cache, returns X-User-* headers
        cache.clear()
        miss_resp = auth_client.get("/api/auth/validate/")
        self.assertEqual(miss_resp.status_code, 200)
        self.assertEqual(miss_resp["X-User-ID"], str(self.user.id))
        self.assertEqual(miss_resp["X-User-Email"], "alice@example.com")
        self.assertEqual(miss_resp["X-User-Role"], "member")

        # Cache hit -> extends TTL and returns same headers
        hit_resp = auth_client.get("/api/auth/validate/")
        self.assertEqual(hit_resp.status_code, 200)
        self.assertEqual(hit_resp["X-User-ID"], str(self.user.id))
        self.assertEqual(hit_resp["X-User-Email"], "alice@example.com")

    # ------------------------------------------------------------------ #
    # Refresh, Logout, and Token Revocation                               #
    # ------------------------------------------------------------------ #

    def test_refresh_rotates_tokens_and_blacklists_previous_access(self):
        tokens = self._login()
        old_access = tokens["access"]
        old_refresh = tokens["refresh"]

        resp = self.client.post("/api/auth/refresh/", {"refresh": old_refresh}, format="json")
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertIn("access", resp.data)
        self.assertIn("refresh", resp.data)
        self.assertNotEqual(resp.data["refresh"], old_refresh)

        # Old refresh token can no longer be reused
        reuse = self.client.post("/api/auth/refresh/", {"refresh": old_refresh}, format="json")
        self.assertEqual(reuse.status_code, 401)

        # New access token validates
        new_client = self._auth_client(resp.data["access"])
        self.assertEqual(new_client.get("/api/auth/validate/").status_code, 200)

        # Rotation records a token_rotation blacklist entry
        self.assertTrue(
            TokenBlacklist.objects.filter(user=self.user, reason="token_rotation").exists()
        )

    def test_refresh_rejects_missing_invalid_and_expired_sessions(self):
        self.assertEqual(self.client.post("/api/auth/refresh/", {}, format="json").status_code, 400)
        self.assertEqual(
            self.client.post("/api/auth/refresh/", {"refresh": "invalid.jwt"}, format="json").status_code,
            401,
        )

        tokens = self._login()
        UserSession.objects.filter(user=self.user).update(
            expires_at=timezone.now() - timedelta(minutes=5)
        )
        expired = self.client.post(
            "/api/auth/refresh/", {"refresh": tokens["refresh"]}, format="json"
        )
        self.assertEqual(expired.status_code, 401)

    def test_logout_and_revoke_invalidate_session_and_access_token(self):
        tokens = self._login()
        auth_client = self._auth_client(tokens["access"])

        logout_resp = auth_client.post(
            "/api/auth/logout/", {"refresh": tokens["refresh"]}, format="json"
        )
        self.assertEqual(logout_resp.status_code, 200)
        self.assertFalse(UserSession.objects.filter(user=self.user).exists())
        self.assertEqual(auth_client.get("/api/auth/validate/").status_code, 401)

        # Manual revocation via /api/auth/revoke/
        tokens2 = self._login()
        auth_client2 = self._auth_client(tokens2["access"])
        revoke_resp = auth_client2.post("/api/auth/revoke/", {}, format="json")
        self.assertEqual(revoke_resp.status_code, 200)
        self.assertTrue(TokenBlacklist.objects.filter(user=self.user, reason="manual_revocation").exists())
        self.assertEqual(auth_client2.get("/api/auth/validate/").status_code, 401)

    def test_logout_all_requires_auth_and_clears_all_sessions(self):
        self.assertEqual(self.client.post("/api/auth/logout-all/", {}, format="json").status_code, 401)

        tokens = self._login()
        extra_refresh = RefreshToken.for_user(self.user)
        UserSession.objects.create(
            user=self.user,
            refresh_token=str(extra_refresh),
            device_info="second-device",
            expires_at=timezone.now() + timedelta(days=7),
        )
        self.assertEqual(UserSession.objects.filter(user=self.user).count(), 2)

        auth_client = self._auth_client(tokens["access"])
        resp = auth_client.post("/api/auth/logout-all/", {}, format="json")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(UserSession.objects.filter(user=self.user).count(), 0)

    # ------------------------------------------------------------------ #
    # Profile and Change Password                                         #
    # ------------------------------------------------------------------ #

    def test_profile_get_and_patch_require_auth(self):
        self.assertEqual(self.client.get("/api/auth/profile/").status_code, 401)

        tokens = self._login()
        auth_client = self._auth_client(tokens["access"])

        get_resp = auth_client.get("/api/auth/profile/")
        self.assertEqual(get_resp.status_code, 200)
        self.assertEqual(get_resp.data["email"], "alice@example.com")
        self.assertEqual(get_resp.data["full_name"], "Alice Tester")

        patch_resp = auth_client.patch(
            "/api/auth/profile/update/",
            {"full_name": "Alice Updated", "job_title": "QA Lead", "bio": "Testing"},
            format="json",
        )
        self.assertEqual(patch_resp.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.full_name, "Alice Updated")
        self.assertEqual(self.user.job_title, "QA Lead")
        self.assertEqual(self.user.bio, "Testing")

    def test_change_password_validates_current_password_and_updates(self):
        tokens = self._login()
        auth_client = self._auth_client(tokens["access"])

        bad = auth_client.post(
            "/api/auth/password/change/",
            {"current_password": "WrongPassword!", "new_password": "NewStrongPass123!"},
            format="json",
        )
        self.assertEqual(bad.status_code, 400)

        ok = auth_client.post(
            "/api/auth/password/change/",
            {"current_password": self.password, "new_password": "NewStrongPass123!"},
            format="json",
        )
        self.assertEqual(ok.status_code, 200)

        # New password works for login; old password fails
        self.assertEqual(
            self.client.post(
                "/api/auth/login/",
                {"email": "alice@example.com", "password": self.password},
                format="json",
            ).status_code,
            401,
        )
        self._login(password="NewStrongPass123!")
