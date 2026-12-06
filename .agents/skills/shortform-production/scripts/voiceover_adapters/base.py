"""Voiceover provider adapter contract and registry."""
from __future__ import annotations

from abc import ABC, abstractmethod
import hashlib
import json
from pathlib import Path
import tempfile

USER_AGENT = 'content-engine/1.0'
DEFAULT_PROVIDER = 'fish_audio'


def fingerprint(payload: dict) -> str:
    return hashlib.sha256(
        json.dumps(payload, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    ).hexdigest()


def file_hash(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def atomic_write(path: Path, data: bytes) -> None:
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as handle:
            temporary = Path(handle.name)
            handle.write(data)
        temporary.replace(path)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


class VoiceoverAdapter(ABC):
    """Base contract for voiceover TTS provider adapters."""

    name: str
    default_model: str
    supported_models: tuple[str, ...]
    api_key_env_keys: tuple[str, ...]
    voice_id_env_keys: tuple[str, ...]
    api_key_placeholders: frozenset[str]
    voice_id_placeholders: frozenset[str]
    supports_native_alignment: bool
    supported_transports: tuple[str, ...]
    supports_mcp_import: bool = False

    def is_placeholder_api_key(self, value: str) -> bool:
        return value.strip().lower() in self.api_key_placeholders

    def is_placeholder_voice(self, value: str) -> bool:
        return value.strip().lower() in self.voice_id_placeholders

    def resolve_api_key(self, env: dict[str, str]) -> str | None:
        for key in self.api_key_env_keys:
            raw = env.get(key, '').strip()
            if raw and not self.is_placeholder_api_key(raw):
                return raw
        return None

    def resolve_env_voice(self, env: dict[str, str]) -> tuple[str, dict]:
        for key in self.voice_id_env_keys:
            raw = env.get(key, '').strip()
            if raw and not self.is_placeholder_voice(raw):
                return raw, {'source': 'project_env', 'key': key}
        primary = self.voice_id_env_keys[0]
        raise ValueError(f'Set {primary} in the project root .env; no fallback voice is selected')

    def validate_transport(self, transport: str) -> None:
        if transport not in self.supported_transports:
            allowed = ', '.join(self.supported_transports)
            raise ValueError(f'Provider {self.name!r} only supports transports: {allowed}')

    def describe(self) -> dict:
        return {
            'provider': self.name,
            'default_model': self.default_model,
            'supported_models': list(self.supported_models),
            'api_key_env_keys': list(self.api_key_env_keys),
            'voice_id_env_keys': list(self.voice_id_env_keys),
            'supports_native_alignment': self.supports_native_alignment,
            'supported_transports': list(self.supported_transports),
            'supports_mcp_import': self.supports_mcp_import,
        }

    @abstractmethod
    def valid_transports(self) -> tuple[str, ...]:
        """Return valid tts_transport provenance identifiers for this provider."""

    @abstractmethod
    def check_api_key(self, env: dict[str, str], *, timeout: int = 15, opener=None) -> dict:
        """Verify provider API credentials without spending synthesis credits."""

    @abstractmethod
    def build_payload(self, request: dict, voice: str) -> dict:
        """Validate request fields and return the canonical synthesis payload for hashing."""

    @abstractmethod
    def api_response(self, payload: dict, api_key: str, *, timeout: int = 180, opener=None) -> dict:
        """Call the provider REST API once and return a crash-safe pending take envelope."""

    @abstractmethod
    def pending_paths(self, dest: Path) -> dict[str, Path]:
        """Map active transport names to their pending response artifact paths."""

    @abstractmethod
    def check_status(self, dest: Path, env: dict[str, str], *, transport: str = 'auto') -> str:
        """Return read-only status (resume_api/resume_cli/awaiting_api/awaiting_cli)."""

    @abstractmethod
    def recover_saved_take(
        self,
        pending: Path,
        dest: Path,
        identity: str,
        timings: Path | None,
        timings_loader,
        *,
        transport: str,
    ) -> tuple[dict, dict]:
        """Extract audio bytes from a pending response artifact and return (result, provenance)."""
