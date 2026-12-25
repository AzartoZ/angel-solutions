"""FastAPI application entry point for Angel Solutions — Web Development & Digital Agency."""

from __future__ import annotations

import logging
import mimetypes
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

from fastapi import FastAPI, Header, Query, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from app.agency_data import get_agency_data
from app.config import Settings, load_settings
from app.database import Database, generate_record_id
from app.mailer import EmailService
from app.schemas import InquiryRequest
from app.security import (
    BodySizeLimitMiddleware,
    SecurityHeadersMiddleware,
    SlidingWindowRateLimiter,
    apply_security_headers,
    get_client_ip,
    verify_admin_token,
)

logger = logging.getLogger("angel_solutions.api")


def _register_static_mimetypes() -> None:
    mimetypes.add_type("image/webp", ".webp", strict=True)
    mimetypes.add_type("model/gltf-binary", ".glb", strict=True)
    mimetypes.add_type("video/webm", ".webm", strict=True)
    mimetypes.add_type("image/svg+xml", ".svg", strict=True)


_register_static_mimetypes()


def _format_validation_errors(exc: RequestValidationError) -> dict[str, str]:
    errors: dict[str, str] = {}
    for err in exc.errors():
        loc = [str(part) for part in err.get("loc", ()) if part != "body"]
        field = ".".join(loc) if loc else "request"
        raw_msg = str(err.get("msg", "Invalid value."))
        if raw_msg.startswith("Value error, "):
            raw_msg = raw_msg[len("Value error, ") :]
        if "::" in raw_msg:
            parsed_field, parsed_msg = raw_msg.split("::", 1)
            if parsed_field:
                field = parsed_field
            raw_msg = parsed_msg
        elif err.get("type") == "missing":
            raw_msg = "This field is required."
        elif err.get("type") == "json_invalid":
            raw_msg = "Invalid JSON payload."
        errors.setdefault(field, raw_msg)
    return errors


def _serve_static_file(static_dir: Path, filename: str, media_type: str | None = None) -> Any:
    file_path = static_dir / filename
    if not file_path.is_file():
        return JSONResponse(
            status_code=status.HTTP_404_NOT_FOUND,
            content={"ok": False, "error": "not_found", "message": "Requested resource was not found."},
        )
    if media_type:
        return FileResponse(str(file_path), media_type=media_type)
    return FileResponse(str(file_path))


def create_app(settings: Settings | None = None) -> FastAPI:
    cfg = settings or load_settings()
    db = Database(cfg.database_path)
    mailer = EmailService(cfg)
    rate_limiter = SlidingWindowRateLimiter(
        max_requests=cfg.rate_limit_max,
        window_seconds=cfg.rate_limit_window_sec,
    )

    @asynccontextmanager
    async def lifespan(_app: FastAPI):
        db.init_db()
        yield

    application = FastAPI(
        title="Angel Solutions Agency API",
        version="1.0.0",
        docs_url=None if cfg.is_production else "/docs",
        redoc_url=None if cfg.is_production else "/redoc",
        openapi_url=None if cfg.is_production else "/openapi.json",
        lifespan=lifespan,
    )

    db.init_db()

    application.state.settings = cfg
    application.state.db = db
    application.state.mailer = mailer
    application.state.rate_limiter = rate_limiter

    application.add_middleware(
        BodySizeLimitMiddleware,
        max_body_bytes=cfg.max_body_bytes,
    )

    if cfg.allowed_origins:
        application.add_middleware(
            CORSMiddleware,
            allow_origins=list(cfg.allowed_origins),
            allow_methods=["GET", "POST"],
            allow_headers=["Content-Type", "X-Admin-Token"],
        )

    application.add_middleware(
        SecurityHeadersMiddleware,
        is_production=cfg.is_production,
        trust_proxy_headers=cfg.trust_proxy_headers,
    )

    @application.exception_handler(RequestValidationError)
    async def validation_exception_handler(
        request: Request, exc: RequestValidationError
    ) -> JSONResponse:
        field_errors = _format_validation_errors(exc)
        accept_sr = "sr" in (request.query_params.get("lang", "")).lower()
        top_msg = (
            "Proverite označena polja i pokušajte ponovo."
            if accept_sr
            else "Please check the highlighted fields and try again."
        )
        return JSONResponse(
            status_code=422,
            content={
                "ok": False,
                "error": "validation_error",
                "message": top_msg,
                "errors": field_errors,
            },
        )

    @application.exception_handler(Exception)
    async def unhandled_exception_handler(_request: Request, exc: Exception) -> JSONResponse:
        logger.exception("Unhandled server exception: %s", type(exc).__name__)
        resp = JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                "ok": False,
                "error": "server_error",
                "message": "An unexpected error occurred. Please email mark@angel-solutions.dev directly.",
            },
        )
        return apply_security_headers(
            resp,
            is_production=cfg.is_production,
            is_https=cfg.is_production,
            no_store=True,
        )

    _register_static_mimetypes()
    application.mount(
        "/static",
        StaticFiles(directory=str(cfg.static_dir), check_dir=False),
        name="static",
    )

    @application.get("/", include_in_schema=False)
    async def serve_index():
        return _serve_static_file(cfg.static_dir, "index.html", "text/html; charset=utf-8")

    @application.get("/privacy", include_in_schema=False)
    @application.get("/privacy.html", include_in_schema=False)
    @application.get("/politika-privatnosti", include_in_schema=False)
    @application.get("/politika-privatnosti.html", include_in_schema=False)
    async def serve_privacy():
        return _serve_static_file(cfg.static_dir, "privacy.html", "text/html; charset=utf-8")

    @application.get("/robots.txt", include_in_schema=False)
    async def serve_robots():
        return _serve_static_file(cfg.static_dir, "robots.txt", "text/plain; charset=utf-8")

    @application.get("/llms.txt", include_in_schema=False)
    async def serve_llms():
        return _serve_static_file(cfg.static_dir, "llms.txt", "text/plain; charset=utf-8")

    @application.get("/sitemap.xml", include_in_schema=False)
    async def serve_sitemap():
        return _serve_static_file(cfg.static_dir, "sitemap.xml", "application/xml; charset=utf-8")

    @application.get("/favicon.svg", include_in_schema=False)
    async def serve_favicon():
        return _serve_static_file(cfg.static_dir, "favicon.svg", "image/svg+xml")

    @application.get("/api/health")
    async def health_check() -> JSONResponse:
        db_ok = db.check_health()
        status_code = status.HTTP_200_OK if db_ok else status.HTTP_503_SERVICE_UNAVAILABLE
        return JSONResponse(
            status_code=status_code,
            content={
                "ok": db_ok,
                "service": "angel-solutions-api",
                "status": "healthy" if db_ok else "degraded",
                "db": "ok" if db_ok else "error",
            },
        )

    @application.get("/api/agency")
    async def get_agency() -> dict[str, Any]:
        return get_agency_data()

    @application.post("/api/inquiries", status_code=status.HTTP_201_CREATED)
    async def create_inquiry(request: Request, payload: InquiryRequest) -> JSONResponse:
        is_sr = payload.lang == "sr"
        client_ip = get_client_ip(
            request,
            trust_proxy_headers=cfg.trust_proxy_headers,
            trusted_proxy_ips=cfg.trusted_proxy_ips,
        )
        allowed, retry_after = rate_limiter.check(f"inquiries:{client_ip}")
        if not allowed:
            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                headers={"Retry-After": str(retry_after)},
                content={
                    "ok": False,
                    "error": "rate_limited",
                    "message": (
                        "Poslali ste previše zahteva. Pokušajte ponovo za nekoliko minuta."
                        if is_sr
                        else "Too many requests sent. Please try again in a few minutes."
                    ),
                },
            )

        success_msg = (
            "Hvala! Vaš upit je primljen. Odgovorićemo u roku od 24 sata."
            if is_sr
            else "Thank you! Your inquiry has been received. We will reply within 24 hours."
        )

        # Silent honeypot trap
        if payload.website:
            return JSONResponse(
                status_code=status.HTTP_201_CREATED,
                content={
                    "ok": True,
                    "inquiry_id": generate_record_id("AS"),
                    "message": success_msg,
                },
            )

        record = db.create_inquiry(
            name=payload.name,
            email=payload.email,
            project_type=payload.project_type,
            message=payload.message,
            lang=payload.lang,
            consent=bool(payload.consent),
            client_ip=client_ip,
        )
        mailer.send_inquiry_notification(record)

        return JSONResponse(
            status_code=status.HTTP_201_CREATED,
            content={
                "ok": True,
                "inquiry_id": record["id"],
                "message": success_msg,
            },
        )

    @application.get("/api/admin/inquiries")
    async def list_admin_inquiries(
        limit: int = Query(default=50, ge=1, le=200),
        x_admin_token: str | None = Header(default=None, alias="X-Admin-Token"),
    ) -> JSONResponse:
        if not verify_admin_token(x_admin_token, cfg.admin_token):
            return JSONResponse(
                status_code=status.HTTP_401_UNAUTHORIZED,
                content={
                    "ok": False,
                    "error": "unauthorized",
                    "message": "Invalid or missing administrator token.",
                },
            )

        inquiries = db.list_inquiries(limit=limit)
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content={"ok": True, "inquiries": inquiries},
        )

    return application


app = create_app()
