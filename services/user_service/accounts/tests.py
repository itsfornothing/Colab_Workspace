from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from .models import UserProfile

User = get_user_model()


class UserAccountsAPITests(TestCase):
    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            email="profile.owner@example.com",
            username="profile_owner",
            full_name="Profile Owner",
            password="StrongPassword123!",
        )
        self.other = User.objects.create_user(
            email="colleague@example.com",
            username="colleague_dev",
            full_name="Colleague Dev",
            password="StrongPassword123!",
        )
        refresh = RefreshToken.for_user(self.user)
        refresh["user_id"] = str(self.user.id)
        self.client = APIClient()
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {str(refresh.access_token)}")

    def test_user_profile_created_with_defaults_by_signal(self):
        profile = UserProfile.objects.get(user=self.user)
        self.assertEqual(profile.online_status, "offline")
        self.assertEqual(profile.timezone, "UTC")
        self.assertEqual(profile.locale, "en")

    def test_update_presence_validates_and_updates_status(self):
        invalid = self.client.post(
            "/api/auth/profile/presence/", {"status": "invisible"}, format="json"
        )
        self.assertEqual(invalid.status_code, 400)

        valid = self.client.post(
            "/api/auth/profile/presence/", {"status": "online"}, format="json"
        )
        self.assertEqual(valid.status_code, 200)
        self.assertEqual(valid.data["status"], "online")
        self.user.profile.refresh_from_db()
        self.assertEqual(self.user.profile.online_status, "online")

    def test_update_fcm_token_and_public_profile_and_search(self):
        fcm_bad = self.client.post("/api/auth/profile/fcm-token/", {}, format="json")
        self.assertEqual(fcm_bad.status_code, 400)

        fcm_ok = self.client.post(
            "/api/auth/profile/fcm-token/", {"fcm_token": "device-token-123"}, format="json"
        )
        self.assertEqual(fcm_ok.status_code, 200)

        pub = APIClient().get(f"/api/users/{self.other.id}/public/")
        self.assertEqual(pub.status_code, 200)
        self.assertEqual(pub.data["username"], "colleague_dev")

        search_short = self.client.get("/api/users/?q=a")
        self.assertEqual(search_short.status_code, 400)

        search_ok = self.client.get("/api/users/?q=colleague")
        self.assertEqual(search_ok.status_code, 200)
        self.assertEqual(len(search_ok.data), 1)
        self.assertEqual(search_ok.data[0]["username"], "colleague_dev")
