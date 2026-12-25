"""Verified bilingual agency profile data for Angel Solutions."""

from __future__ import annotations

from typing import Any


def get_agency_data() -> dict[str, Any]:
    return {
        "name": "Angel Solutions",
        "tagline": {"en": "Web Agency", "sr": "Web Agencija"},
        "email": "mark@angel-solutions.dev",
        "phone": "+381 64 507 4426",
        "availability": {
            "en": "Serbia, Europe & Worldwide (Remote)",
            "sr": "Srbija, region i inostranstvo (Remote)",
        },
        "response_time": "24h",
        "languages": ["sr", "en"],
        "metrics": [
            {"value": "100%", "en": "Mobile-First Design", "sr": "Prilagođeno mobilnim"},
            {"value": "7–14d", "en": "Typical Launch", "sr": "Tipičan rok izrade"},
            {"value": "24h", "en": "Response Time", "sr": "Vreme odgovora"},
            {"value": "SR | EN", "en": "Bilingual Ready", "sr": "Dvojezična izrada"},
        ],
        "services": [
            {"slug": "custom", "en": "Custom Websites", "sr": "Sajtovi po meri"},
            {"slug": "shop", "en": "E-Commerce", "sr": "Web prodavnice"},
            {"slug": "landing", "en": "Landing Pages", "sr": "Landing stranice"},
            {"slug": "app", "en": "Web Apps", "sr": "Web aplikacije"},
            {"slug": "redesign", "en": "Redesign & Speed", "sr": "Redizajn i brzina"},
            {"slug": "maintenance", "en": "Maintenance & SEO", "sr": "Održavanje i SEO"},
        ],
        "packages": [
            {
                "id": "starter",
                "starting_price_eur": 300,
                "turnaround": {"en": "5–7 days", "sr": "5–7 dana"},
                "title": {"en": "Starter", "sr": "Starter"},
                "project_type": "landing",
            },
            {
                "id": "business",
                "starting_price_eur": 650,
                "recommended": True,
                "turnaround": {"en": "10–14 days", "sr": "10–14 dana"},
                "title": {"en": "Business", "sr": "Biznis"},
                "project_type": "custom",
            },
            {
                "id": "premium",
                "starting_price_eur": 1200,
                "turnaround": {"en": "2–5 weeks", "sr": "2–5 nedelja"},
                "title": {"en": "Premium / Custom", "sr": "Premium / Po meri"},
                "project_type": "app",
            },
        ],
        "portfolio": [
            {
                "id": "valkyr-gt-01",
                "status": "live",
                "url": "https://azartoz.github.io/valkyr-gt-01/",
                "title": {"en": "VALKYR GT-01 — 3D Studio", "sr": "VALKYR GT-01 — 3D Studio"},
                "category": {"en": "3D WebGL Configurator", "sr": "3D WebGL Konfigurator"},
            },
            {
                "id": "soko-r01",
                "status": "live",
                "url": "https://azartoz.github.io/soko-r01/",
                "title": {"en": "SOKO R-01 — Moto Atelier", "sr": "SOKO R-01 — Moto Atelier"},
                "category": {"en": "Telemetry & Web Audio App", "sr": "Telemetrija & Web Audio"},
            },
            {
                "id": "royal-dental-study",
                "status": "concept_study",
                "url": "https://azartoz.github.io/royal-dental-redesign-docs/",
                "title": {
                    "en": "Royal Dental Novi Sad (Redesign Study)",
                    "sr": "Royal Dental Novi Sad (Studija redizajna)",
                },
                "category": {"en": "Local Clinic Redesign", "sr": "Redizajn lokalne ordinacije"},
            },
        ],
        "process": [
            {"step": "01", "en": "Discovery", "sr": "Dogovor"},
            {"step": "02", "en": "Design", "sr": "Dizajn"},
            {"step": "03", "en": "Build", "sr": "Izrada"},
            {"step": "04", "en": "Launch", "sr": "Lansiranje"},
        ],
    }
