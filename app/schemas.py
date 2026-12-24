"""Strict Pydantic v2 request schema with bilingual (EN/SR) validation and CRLF protection."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, EmailStr, TypeAdapter, ValidationError, model_validator

_EMAIL_ADAPTER = TypeAdapter(EmailStr)
_FORBIDDEN_HEADER_CHARS = ("\r", "\n", "\x00")
ALLOWED_PROJECT_TYPES = {"custom", "shop", "landing", "app", "redesign", "maintenance"}
ALLOWED_LANGS = {"en", "sr"}


def _msg(lang: str, en_text: str, sr_text: str) -> str:
    return sr_text if lang == "sr" else en_text


class InquiryRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    name: Any = None
    email: Any = None
    project_type: Any = "custom"
    message: Any = None
    lang: str = "en"
    consent: Any = None
    website: Any = ""

    @model_validator(mode="before")
    @classmethod
    def normalize_lang_first(cls, data: Any) -> Any:
        if isinstance(data, dict):
            raw_lang = str(data.get("lang", "en") or "en").strip().lower()
            data = dict(data)
            data["lang"] = raw_lang if raw_lang in ALLOWED_LANGS else "en"
        return data

    @model_validator(mode="after")
    def validate_all_fields(self) -> "InquiryRequest":
        lang = self.lang if self.lang in ALLOWED_LANGS else "en"

        # Honeypot normalization
        if self.website is None:
            self.website = ""
        elif not isinstance(self.website, str):
            self.website = str(self.website)[:200]
        else:
            self.website = self.website.strip()[:200]

        # Name
        if not isinstance(self.name, str) or not self.name.strip():
            raise ValueError(
                f"name::{_msg(lang, 'Please enter your name.', 'Unesite vaše ime i prezime.')}"
            )
        if any(ch in self.name for ch in _FORBIDDEN_HEADER_CHARS):
            raise ValueError(
                f"name::{_msg(lang, 'Name contains invalid control characters.', 'Ime sadrži nedozvoljene kontrolne znakove.')}"
            )
        clean_name = self.name.strip()
        if len(clean_name) < 2 or len(clean_name) > 120:
            raise ValueError(
                f"name::{_msg(lang, 'Name must be between 2 and 120 characters.', 'Ime mora imati između 2 i 120 znakova.')}"
            )
        self.name = clean_name

        # Email
        if not isinstance(self.email, str) or not self.email.strip():
            raise ValueError(
                f"email::{_msg(lang, 'Please enter your email address.', 'Unesite vašu email adresu.')}"
            )
        if any(ch in self.email for ch in _FORBIDDEN_HEADER_CHARS):
            raise ValueError(
                f"email::{_msg(lang, 'Email contains invalid control characters.', 'Email sadrži nedozvoljene kontrolne znakove.')}"
            )
        clean_email = self.email.strip()
        if len(clean_email) > 254:
            raise ValueError(
                f"email::{_msg(lang, 'Please enter a valid email address.', 'Unesite ispravnu email adresu.')}"
            )
        try:
            self.email = str(_EMAIL_ADAPTER.validate_python(clean_email))
        except ValidationError as exc:
            raise ValueError(
                f"email::{_msg(lang, 'Please enter a valid email address.', 'Unesite ispravnu email adresu.')}"
            ) from exc

        # Project type allowlist
        if not isinstance(self.project_type, str):
            raise ValueError(
                f"project_type::{_msg(lang, 'Invalid project type selected.', 'Izabrana je nevažeća vrsta projekta.')}"
            )
        clean_type = self.project_type.strip().lower()
        if clean_type not in ALLOWED_PROJECT_TYPES:
            raise ValueError(
                f"project_type::{_msg(lang, 'Please select a valid project type.', 'Izaberite važeću vrstu sajta.')}"
            )
        self.project_type = clean_type

        # Message
        if not isinstance(self.message, str) or not self.message.strip():
            raise ValueError(
                f"message::{_msg(lang, 'Please tell us briefly about your project.', 'Unesite kratak opis projekta.')}"
            )
        if "\x00" in self.message:
            raise ValueError(
                f"message::{_msg(lang, 'Message contains invalid control characters.', 'Poruka sadrži nedozvoljene kontrolne znakove.')}"
            )
        clean_msg = self.message.strip()
        if len(clean_msg) < 10 or len(clean_msg) > 3000:
            raise ValueError(
                f"message::{_msg(lang, 'Message must be between 10 and 3000 characters.', 'Poruka mora imati između 10 i 3000 znakova.')}"
            )
        self.message = clean_msg

        # Consent
        if self.consent is not True:
            raise ValueError(
                f"consent::{_msg(lang, 'Please accept the privacy policy before sending.', 'Potrebna je saglasnost sa politikom privatnosti pre slanja.')}"
            )

        return self
