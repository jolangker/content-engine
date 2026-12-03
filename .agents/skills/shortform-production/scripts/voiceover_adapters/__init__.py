"""Voiceover provider adapter registry."""
from __future__ import annotations

from .base import DEFAULT_PROVIDER, USER_AGENT, VoiceoverAdapter, atomic_write, file_hash, fingerprint
from .elevenlabs import ElevenLabsAdapter
from .fish_audio import FishAudioAdapter

_ADAPTERS: dict[str, VoiceoverAdapter] = {}


def register_adapter(adapter: VoiceoverAdapter) -> None:
    _ADAPTERS[adapter.name] = adapter


def get_adapter(provider: str | None) -> VoiceoverAdapter:
    name = (provider or DEFAULT_PROVIDER).strip()
    adapter = _ADAPTERS.get(name)
    if adapter is None:
        available = ', '.join(sorted(_ADAPTERS))
        raise ValueError(f'Unknown voiceover provider {provider!r}; registered providers: {available}')
    return adapter


def registered_providers() -> tuple[str, ...]:
    return tuple(sorted(_ADAPTERS))


def list_adapters() -> list[dict]:
    return [_ADAPTERS[name].describe() for name in registered_providers()]


register_adapter(ElevenLabsAdapter())
register_adapter(FishAudioAdapter())

__all__ = [
    'DEFAULT_PROVIDER',
    'USER_AGENT',
    'VoiceoverAdapter',
    'ElevenLabsAdapter',
    'FishAudioAdapter',
    'atomic_write',
    'file_hash',
    'fingerprint',
    'register_adapter',
    'get_adapter',
    'registered_providers',
    'list_adapters',
]
