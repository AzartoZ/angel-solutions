"""Verified bilingual agency profile data for Angel Solutions."""

from __future__ import annotations

from typing import Any


def get_agency_data() -> dict[str, Any]:
    return {
        "name": "Angel Solutions",
        "tagline": {"en": "Web Agency", "sr": "Web Agencija"},
        "email": "mark@angel-solutions.dev",
        "availability": {"en": "Worldwide & Remote", "sr": "Ceo svet (Remote)"},
        "response_time": "24h",
        "languages": ["en", "sr"],
        "metrics": [
            {"value": "40+", "en": "Sites Launched", "sr": "Lansiranih sajtova"},
            {"value": "100%", "en": "Mobile Responsive", "sr": "Prilagođeno mobilnim"},
            {"value": "24h", "en": "Response Time", "sr": "Vreme odgovora"},
            {"value": "5.0", "en": "Client Rating", "sr": "Ocena klijenata"},
        ],
        "services": [
            {"slug": "custom", "en": "Custom Websites", "sr": "Sajtovi po meri"},
            {"slug": "shop", "en": "E-Commerce", "sr": "Web prodavnice"},
            {"slug": "landing", "en": "Landing Pages", "sr": "Landing stranice"},
            {"slug": "app", "en": "Web Apps", "sr": "Web aplikacije"},
            {"slug": "redesign", "en": "Redesign & Speed", "sr": "Redizajn i brzina"},
            {"slug": "maintenance", "en": "Maintenance & SEO", "sr": "Održavanje i SEO"},
        ],
        "portfolio_demos": [
            {
                "id": "wood",
                "domain": "oak-and-form.angel-solutions.dev",
                "title": {"en": "Oak & Form Carpentry", "sr": "Hrast & Forma Stolarija"},
            },
            {
                "id": "nails",
                "domain": "luxe-nails.angel-solutions.dev",
                "title": {"en": "Luxe Nails Studio", "sr": "Luxe Nails Studio"},
            },
            {
                "id": "cafe",
                "domain": "pixelhub-cafe.angel-solutions.dev",
                "title": {"en": "PixelHub Cafe", "sr": "PixelHub Cafe"},
            },
        ],
        "process": [
            {"step": "01", "en": "Discovery", "sr": "Dogovor"},
            {"step": "02", "en": "Design", "sr": "Dizajn"},
            {"step": "03", "en": "Build", "sr": "Izrada"},
            {"step": "04", "en": "Launch", "sr": "Lansiranje"},
        ],
    }
