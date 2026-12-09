"""Direct official API adapters for platform insights (Meta Graph API + YouTube Data/Analytics API)."""
from __future__ import annotations

from .base import (
    ChannelInfo,
    CommentRecord,
    InsightsAdapterError,
    MetricSnapshot,
    PostRecord,
    normalize_env_suffix,
    normalize_handle,
    resolve_aliased_secret,
)
from .meta import MetaInsightsAdapter
from .youtube import YouTubeInsightsAdapter

__all__ = [
    'ChannelInfo',
    'CommentRecord',
    'InsightsAdapterError',
    'MetricSnapshot',
    'PostRecord',
    'MetaInsightsAdapter',
    'YouTubeInsightsAdapter',
    'normalize_env_suffix',
    'normalize_handle',
    'resolve_aliased_secret',
]
