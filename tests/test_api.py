"""Comprehensive API, bilingual validation, MIME, and security tests for Angel Solutions."""

from __future__ import annotations

import json
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.config import BASE_DIR, Settings
from app.main import create_app


def _make_settings(
    tmp_path: Path,
    *,
    app_env: str = "development",
    admin_token: str = "test-angel-admin-secret-999",
    rate_limit_max: int = 5,
    rate_limit_window_sec: int = 600,
    trust_proxy_headers: bool = False,
    trusted_proxy_ips: tuple[str, ...] = (),
    static_dir: Path | None = None,
    max_body_bytes: int = 32_768,
) -> Settings:
    return Settings(
        app_env=app_env,
        app_host="127.0.0.1",
        app_port=8001,
        public_site_url="https://angel-solutions.dev",
        database_path=tmp_path / "data" / "test_angel.db",
        outbox_dir=tmp_path / "data" / "outbox",
        static_dir=static_dir or (BASE_DIR / "static"),
        contact_to_email="mark@angel-solutions.dev",
        email_provider="local",
        mail_from="noreply@angel-solutions.dev",
        resend_api_key="",
        smtp_host="",
        smtp_port=587,
        smtp_user="",
        smtp_pass="",
        admin_token=admin_token,
        allowed_origins=(),
        rate_limit_max=rate_limit_max,
        rate_limit_window_sec=rate_limit_window_sec,
        trust_proxy_headers=trust_proxy_headers,
        trusted_proxy_ips=trusted_proxy_ips,
        max_body_bytes=max_body_bytes,
    )


@pytest.fixture()
def settings(tmp_path: Path) -> Settings:
    return _make_settings(tmp_path)


@pytest.fixture()
def client(settings: Settings):
    app = create_app(settings=settings)
    with TestClient(app) as test_client:
        yield test_client


def _valid_payload(**overrides):
    base = {
        "name": "Sarah Jenkins",
        "email": "sarah@atelier.example",
        "project_type": "custom",
        "message": "We need a bilingual EN/SR website for our boutique interior architecture firm.",
        "lang": "en",
        "consent": True,
        "website": "",
    }
    base.update(overrides)
    return base


def test_health_and_strict_security_headers(client: TestClient) -> None:
    resp = client.get("/api/health")
    assert resp.status_code == 200
    body = resp.json()
    assert body == {
        "ok": True,
        "service": "angel-solutions-api",
        "status": "healthy",
        "db": "ok",
    }
    assert resp.headers["x-content-type-options"] == "nosniff"
    assert resp.headers["referrer-policy"] == "strict-origin-when-cross-origin"
    assert resp.headers["x-frame-options"] == "SAMEORIGIN"
    assert resp.headers["cross-origin-opener-policy"] == "same-origin"
    assert resp.headers["cache-control"] == "no-store"
    csp = resp.headers["content-security-policy"]
    assert "script-src 'self'" in csp
    assert "'unsafe-inline'" not in csp.split("script-src")[1].split(";")[0]


def test_production_hsts_and_disabled_docs(tmp_path: Path) -> None:
    prod_client = TestClient(create_app(_make_settings(tmp_path, app_env="production")))
    resp = prod_client.get("/api/health")
    assert resp.status_code == 200
    assert resp.headers["strict-transport-security"] == "max-age=31536000; includeSubDomains"
    assert prod_client.get("/docs").status_code == 404
    assert prod_client.get("/openapi.json").status_code == 404


def test_agency_verified_data(client: TestClient) -> None:
    resp = client.get("/api/agency")
    assert resp.status_code == 200
    data = resp.json()
    assert data["email"] == "mark@angel-solutions.dev"
    assert len(data["services"]) == 6
    assert len(data["packages"]) == 3
    assert len(data["portfolio"]) == 3
    live_urls = [p["url"] for p in data["portfolio"] if p["url"]]
    assert "https://azartoz.github.io/valkyr-gt-01/" in live_urls
    assert "https://azartoz.github.io/soko-r01/" in live_urls
    assert "https://azartoz.github.io/royal-dental-redesign-docs/" in live_urls
    assert data["phone"] == "+381 64 507 4426"


def test_create_inquiry_persists_sqlite_and_escapes_xss_in_outbox(
    client: TestClient, settings: Settings
) -> None:
    payload = _valid_payload(message="Hello <script>alert(1)</script> custom web app request!")
    resp = client.post("/api/inquiries", json=payload)
    assert resp.status_code == 201
    body = resp.json()
    assert body["ok"] is True
    assert body["inquiry_id"].startswith("AS-")

    outbox_file = settings.outbox_dir / f"{body['inquiry_id']}.json"
    assert outbox_file.is_file()
    envelope = json.loads(outbox_file.read_text(encoding="utf-8"))
    assert envelope["reply_to"] == "sarah@atelier.example"
    assert envelope["from"] == "noreply@angel-solutions.dev"
    assert "<script>" not in envelope["html"]
    assert "&lt;script&gt;" in envelope["html"]


def test_bilingual_validation_and_crlf_rejection(client: TestClient) -> None:
    # Serbian validation messages
    resp_sr = client.post(
        "/api/inquiries?lang=sr",
        json=_valid_payload(name="", email="bad", consent=False, lang="sr"),
    )
    assert resp_sr.status_code == 422
    data_sr = resp_sr.json()
    assert data_sr["ok"] is False
    assert "name" in data_sr["errors"]

    # CRLF header injection attempt
    resp_crlf = client.post(
        "/api/inquiries",
        json=_valid_payload(name="Attacker\r\nBcc: victim@example.com"),
    )
    assert resp_crlf.status_code == 422


def test_honeypot_silently_drops_bot_submission(
    client: TestClient, settings: Settings
) -> None:
    resp = client.post(
        "/api/inquiries",
        json=_valid_payload(website="https://spam.bot.example"),
    )
    assert resp.status_code == 201
    admin_resp = client.get(
        "/api/admin/inquiries",
        headers={"X-Admin-Token": settings.admin_token},
    )
    assert admin_resp.status_code == 200
    assert admin_resp.json()["inquiries"] == []


def test_rate_limiting_cannot_be_bypassed_by_xff(tmp_path: Path) -> None:
    limited_client = TestClient(
        create_app(_make_settings(tmp_path, rate_limit_max=2, trust_proxy_headers=False))
    )
    assert limited_client.post(
        "/api/inquiries", json=_valid_payload(), headers={"X-Forwarded-For": "1.1.1.1"}
    ).status_code == 201
    assert limited_client.post(
        "/api/inquiries", json=_valid_payload(), headers={"X-Forwarded-For": "2.2.2.2"}
    ).status_code == 201
    blocked = limited_client.post(
        "/api/inquiries", json=_valid_payload(), headers={"X-Forwarded-For": "3.3.3.3"}
    )
    assert blocked.status_code == 429


def test_admin_endpoint_requires_valid_token(client: TestClient, settings: Settings) -> None:
    assert client.get("/api/admin/inquiries").status_code == 401
    assert client.get("/api/admin/inquiries", headers={"X-Admin-Token": "wrong"}).status_code == 401
    ok = client.get("/api/admin/inquiries", headers={"X-Admin-Token": settings.admin_token})
    assert ok.status_code == 200
    assert ok.headers["cache-control"] == "no-store"


def test_oversized_body_rejected_with_413(tmp_path: Path) -> None:
    tiny_client = TestClient(create_app(_make_settings(tmp_path, max_body_bytes=256)))
    big = _valid_payload(message="A" * 1000)
    resp = tiny_client.post("/api/inquiries", json=big)
    assert resp.status_code == 413


def test_static_pages_and_mime_types(client: TestClient) -> None:
    for route in ["/", "/privacy", "/politika-privatnosti", "/robots.txt", "/sitemap.xml", "/llms.txt"]:
        r = client.get(route)
        assert r.status_code == 200, f"Route {route} returned {r.status_code}"

    llms = client.get("/llms.txt")
    assert "Angel Solutions" in llms.text
    assert "https://azartoz.github.io/valkyr-gt-01/" in llms.text
    assert "https://azartoz.github.io/soko-r01/" in llms.text

    og = client.get("/static/media/og-image.webp")
    assert og.status_code == 200
    assert og.headers["content-type"].startswith("image/webp")

    fav = client.get("/static/favicon.svg")
    assert fav.status_code == 200
    assert fav.headers["content-type"].startswith("image/svg+xml")


def test_unhandled_500_preserves_security_headers(tmp_path: Path) -> None:
    app = create_app(_make_settings(tmp_path, app_env="production"))

    @app.get("/api/_test_boom")
    async def _boom():
        raise RuntimeError("simulated internal failure")

    with TestClient(app, raise_server_exceptions=False) as err_client:
        resp = err_client.get("/api/_test_boom")
        assert resp.status_code == 500
        assert "traceback" not in resp.text.lower()
        assert resp.headers["x-frame-options"] == "SAMEORIGIN"
        assert resp.headers["x-content-type-options"] == "nosniff"
        assert "script-src 'self'" in resp.headers["content-security-policy"]
