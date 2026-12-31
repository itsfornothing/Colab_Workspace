import uuid
from datetime import datetime, timedelta, timezone
from unittest.mock import patch

import jwt
from django.conf import settings
from django.contrib.auth.models import User
from django.core.cache import cache
from django.db import IntegrityError
from django.test import TestCase
from rest_framework.test import APIClient

from .models import Channel, ChannelMembership, Membership, Workspace
from .serializers import MembershipSerializer, WorkspaceSerializer
from .services import create_workspace_service


def _make_jwt(user_uuid: str, email: str = "test@example.com") -> str:
    payload = {
        "token_type": "access",
        "user_id": user_uuid,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=30),
        "iat": datetime.now(timezone.utc),
        "jti": uuid.uuid4().hex,
    }
    return jwt.encode(
        payload,
        settings.SIMPLE_JWT["SIGNING_KEY"],
        algorithm=settings.SIMPLE_JWT["ALGORITHM"],
    )


class WorkspaceAPITests(TestCase):
    def setUp(self):
        cache.clear()
        self.user_uuid = str(uuid.uuid4())
        self.other_uuid = str(uuid.uuid4())

        self.client = APIClient()
        self.token = _make_jwt(self.user_uuid, email="owner@example.com")
        self.other_token = _make_jwt(self.other_uuid, email="other@example.com")

        self.user = User.objects.create_user(
            username=self.user_uuid, email="owner@example.com"
        )
        self.other_user = User.objects.create_user(
            username=self.other_uuid, email="other@example.com"
        )

    def _auth_client(self, token=None) -> APIClient:
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f"Bearer {token or self.token}")
        return client

    def _create_workspace(self, owner=None, name="Acme", is_active=True) -> Workspace:
        owner = owner or self.user
        ws = Workspace.objects.create(name=name, owner=owner, is_active=is_active)
        Membership.objects.create(user=owner, workspace=ws, role="owner")
        ch = Channel.objects.create(workspace=ws, name="general", created_by=owner)
        ChannelMembership.objects.create(user=owner, channel=ch)
        return ws

    # ------------------------------------------------------------------ #
    # Authentication checks                                               #
    # ------------------------------------------------------------------ #

    def test_unauthenticated_requests_return_401(self):
        self.assertEqual(self.client.get("/api/workspaces/list/").status_code, 401)
        self.assertEqual(
            self.client.post("/api/workspaces/", {"name": "Test"}, format="json").status_code,
            401,
        )
        self.assertEqual(
            self.client.post(
                "/api/workspaces/switch/",
                {"workspace_id": str(uuid.uuid4())},
                format="json",
            ).status_code,
            401,
        )

    # ------------------------------------------------------------------ #
    # POST /api/workspaces/                                               #
    # ------------------------------------------------------------------ #

    def test_create_workspace_success_and_db_records(self):
        client = self._auth_client()
        resp = client.post(
            "/api/workspaces/",
            {"name": "Engineering", "description": "Core team"},
            format="json",
        )
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertEqual(resp.data["message"], "Workspace created.")
        ws_data = resp.data["workspace"]
        self.assertEqual(ws_data["name"], "Engineering")
        self.assertEqual(ws_data["slug"], "engineering")
        self.assertEqual(ws_data["description"], "Core team")
        self.assertEqual(ws_data["member_count"], 1)

        ws = Workspace.objects.get(id=ws_data["id"])
        self.assertEqual(ws.slug, "engineering")
        self.assertEqual(ws.owner, self.user)
        self.assertTrue(
            Membership.objects.filter(user=self.user, workspace=ws, role="owner").exists()
        )
        general = Channel.objects.get(workspace=ws, name="general")
        self.assertTrue(
            ChannelMembership.objects.filter(user=self.user, channel=general).exists()
        )

    def test_create_workspace_unique_slug_collision(self):
        client = self._auth_client()
        r1 = client.post("/api/workspaces/", {"name": "Engineering"}, format="json")
        r2 = client.post("/api/workspaces/", {"name": "Engineering"}, format="json")
        r3 = client.post("/api/workspaces/", {"name": "Engineering"}, format="json")

        self.assertEqual(r1.status_code, 201)
        self.assertEqual(r2.status_code, 201)
        self.assertEqual(r3.status_code, 201)

        self.assertEqual(r1.data["workspace"]["slug"], "engineering")
        self.assertEqual(r2.data["workspace"]["slug"], "engineering-2")
        self.assertEqual(r3.data["workspace"]["slug"], "engineering-3")

    def test_create_workspace_slug_fallback_for_symbols(self):
        client = self._auth_client()
        r1 = client.post("/api/workspaces/", {"name": "!!!"}, format="json")
        r2 = client.post("/api/workspaces/", {"name": "@@@"}, format="json")

        self.assertEqual(r1.status_code, 201)
        self.assertEqual(r2.status_code, 201)
        self.assertEqual(r1.data["workspace"]["slug"], "workspace")
        self.assertEqual(r2.data["workspace"]["slug"], "workspace-2")

    def test_create_workspace_retries_on_integrity_error_race(self):
        original_create = Workspace.objects.create
        calls = {"count": 0}

        def flaky_create(*args, **kwargs):
            calls["count"] += 1
            if calls["count"] == 1:
                raise IntegrityError("duplicate key value violates unique constraint")
            return original_create(*args, **kwargs)

        with patch.object(Workspace.objects, "create", side_effect=flaky_create):
            ws = create_workspace_service(self.user, "Engineering", "Race test")

        self.assertEqual(calls["count"], 2)
        self.assertEqual(ws.slug, "engineering-2")

    def test_patch_workspace_rename_preserves_existing_slug(self):
        client = self._auth_client()
        created = client.post("/api/workspaces/", {"name": "Engineering"}, format="json")
        ws_id = created.data["workspace"]["id"]

        resp = client.patch(
            f"/api/workspaces/{ws_id}/",
            {"name": "Platform Engineering"},
            format="json",
        )
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(resp.data["name"], "Platform Engineering")
        self.assertEqual(resp.data["slug"], "engineering")

    def test_patch_workspace_rename_backfills_null_slug(self):
        ws = self._create_workspace(owner=self.user, name="Legacy WS")
        self.assertIsNone(ws.slug)
        client = self._auth_client()

        resp = client.patch(
            f"/api/workspaces/{ws.id}/",
            {"name": "Modernized WS"},
            format="json",
        )
        self.assertEqual(resp.status_code, 200, resp.data)
        self.assertEqual(resp.data["slug"], "modernized-ws")

    def test_patch_workspace_explicit_slug_normalized_and_unique(self):
        client = self._auth_client()
        w1 = client.post("/api/workspaces/", {"name": "Alpha"}, format="json").data["workspace"]
        w2 = client.post("/api/workspaces/", {"name": "Beta"}, format="json").data["workspace"]

        # Valid explicit slug gets normalized
        ok_resp = client.patch(
            f"/api/workspaces/{w2['id']}/",
            {"slug": "  Beta Team!  "},
            format="json",
        )
        self.assertEqual(ok_resp.status_code, 200, ok_resp.data)
        self.assertEqual(ok_resp.data["slug"], "beta-team")

        # Duplicate explicit slug returns 400 (not 500)
        dup_resp = client.patch(
            f"/api/workspaces/{w2['id']}/",
            {"slug": w1["slug"]},
            format="json",
        )
        self.assertEqual(dup_resp.status_code, 400)

        # Empty/invalid slug returns 400
        bad_resp = client.patch(
            f"/api/workspaces/{w2['id']}/",
            {"slug": "!!!"},
            format="json",
        )
        self.assertEqual(bad_resp.status_code, 400)

    def test_patch_workspace_slug_integrity_error_returns_400(self):
        client = self._auth_client()
        ws_id = client.post("/api/workspaces/", {"name": "Gamma"}, format="json").data["workspace"]["id"]

        with patch.object(Workspace, "save", side_effect=IntegrityError("slug conflict")):
            resp = client.patch(
                f"/api/workspaces/{ws_id}/",
                {"slug": "gamma-new"},
                format="json",
            )
        self.assertEqual(resp.status_code, 400)

    def test_patch_workspace_invalid_name_returns_400(self):
        client = self._auth_client()
        ws_id = client.post("/api/workspaces/", {"name": "Delta"}, format="json").data["workspace"]["id"]
        for bad_name in ["", "   ", 123, "x" * 256]:
            resp = client.patch(
                f"/api/workspaces/{ws_id}/",
                {"name": bad_name},
                format="json",
            )
            self.assertEqual(resp.status_code, 400, f"Expected 400 for name={bad_name!r}")

    def test_create_workspace_validation_errors(self):
        client = self._auth_client()
        for bad_payload in [
            {},
            {"name": ""},
            {"name": "   "},
            {"name": None},
            {"name": 123},
            {"name": ["list-name"]},
            {"name": "x" * 256},
        ]:
            resp = client.post("/api/workspaces/", bad_payload, format="json")
            self.assertEqual(
                resp.status_code,
                400,
                f"Expected 400 for payload {bad_payload!r}, got {resp.status_code}",
            )

    # ------------------------------------------------------------------ #
    # GET /api/workspaces/list/                                           #
    # ------------------------------------------------------------------ #

    def test_list_workspaces_returns_only_active_member_workspaces(self):
        ws_active = self._create_workspace(owner=self.user, name="Active WS", is_active=True)
        self._create_workspace(owner=self.user, name="Inactive WS", is_active=False)
        self._create_workspace(owner=self.other_user, name="Other WS", is_active=True)

        client = self._auth_client()
        resp = client.get("/api/workspaces/list/")
        self.assertEqual(resp.status_code, 200)
        ids = [item["id"] for item in resp.data]
        self.assertEqual(ids, [str(ws_active.id)])

    def test_list_workspaces_cache_invalidated_on_create(self):
        client = self._auth_client()
        resp1 = client.get("/api/workspaces/list/")
        self.assertEqual(resp1.status_code, 200)
        self.assertEqual(len(resp1.data), 0)

        resp_create = client.post("/api/workspaces/", {"name": "New WS"}, format="json")
        self.assertEqual(resp_create.status_code, 201)

        resp2 = client.get("/api/workspaces/list/")
        self.assertEqual(resp2.status_code, 200)
        self.assertEqual(len(resp2.data), 1)
        self.assertEqual(resp2.data[0]["name"], "New WS")

    def test_delete_workspace_invalidates_cache_for_all_members(self):
        ws = self._create_workspace(owner=self.user, name="Shared WS", is_active=True)
        Membership.objects.create(user=self.other_user, workspace=ws, role="member")

        other_client = self._auth_client(self.other_token)
        # Warm cache for other_user
        warm = other_client.get("/api/workspaces/list/")
        self.assertEqual(warm.status_code, 200)
        self.assertEqual(len(warm.data), 1)

        owner_client = self._auth_client(self.token)
        del_resp = owner_client.delete(f"/api/workspaces/{ws.id}/")
        self.assertEqual(del_resp.status_code, 200)

        after = other_client.get("/api/workspaces/list/")
        self.assertEqual(after.status_code, 200)
        self.assertEqual(len(after.data), 0)

    # ------------------------------------------------------------------ #
    # POST /api/workspaces/switch/                                        #
    # ------------------------------------------------------------------ #

    def test_switch_workspace_success_sets_cache(self):
        ws = self._create_workspace(owner=self.user, name="Switch WS", is_active=True)
        client = self._auth_client()
        resp = client.post(
            "/api/workspaces/switch/",
            {"workspace_id": str(ws.id)},
            format="json",
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["workspace_id"], str(ws.id))
        self.assertEqual(cache.get(f"current_workspace:{self.user.id}"), str(ws.id))

    def test_switch_workspace_missing_id_returns_400(self):
        client = self._auth_client()
        resp = client.post("/api/workspaces/switch/", {}, format="json")
        self.assertEqual(resp.status_code, 400)

    def test_switch_workspace_invalid_uuid_returns_400(self):
        client = self._auth_client()
        resp = client.post(
            "/api/workspaces/switch/",
            {"workspace_id": "not-a-valid-uuid"},
            format="json",
        )
        self.assertEqual(resp.status_code, 400)

    def test_switch_workspace_nonexistent_returns_404(self):
        client = self._auth_client()
        resp = client.post(
            "/api/workspaces/switch/",
            {"workspace_id": str(uuid.uuid4())},
            format="json",
        )
        self.assertEqual(resp.status_code, 404)

    def test_switch_workspace_non_member_returns_403(self):
        ws = self._create_workspace(owner=self.other_user, name="Private WS", is_active=True)
        client = self._auth_client(self.token)
        resp = client.post(
            "/api/workspaces/switch/",
            {"workspace_id": str(ws.id)},
            format="json",
        )
        self.assertEqual(resp.status_code, 403)

    def test_switch_workspace_inactive_returns_404(self):
        ws = self._create_workspace(owner=self.user, name="Archived WS", is_active=False)
        client = self._auth_client(self.token)
        resp = client.post(
            "/api/workspaces/switch/",
            {"workspace_id": str(ws.id)},
            format="json",
        )
        self.assertEqual(resp.status_code, 404)

    # ------------------------------------------------------------------ #
    # Serializer regression checks                                        #
    # ------------------------------------------------------------------ #

    def test_workspace_and_membership_serializers_handle_remote_user_id(self):
        ws = self._create_workspace(owner=self.user, name="Serializer WS")
        membership = Membership.objects.get(user=self.user, workspace=ws)

        ws_data = WorkspaceSerializer(ws).data
        m_data = MembershipSerializer(membership).data

        self.assertEqual(ws_data["owner_id"], self.user_uuid)
        self.assertEqual(m_data["user_id"], self.user_uuid)
