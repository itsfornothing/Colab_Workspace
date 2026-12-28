import warnings

from django.core.cache.backends.base import CacheKeyWarning
from django.core.cache.backends.locmem import LocMemCache

from .settings import *  # noqa: F401, F403

warnings.filterwarnings("ignore", category=CacheKeyWarning)


class LocMemCacheWithExpire(LocMemCache):
    """LocMemCache shim supporting django-redis's .expire() method in offline tests."""

    def expire(self, key, timeout):
        return self.touch(key, timeout)


SECRET_KEY = "test-secret-key-for-user-service-verification"
DEBUG = False
ALLOWED_HOSTS = ["testserver", "localhost", "127.0.0.1"]

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": ":memory:",
    }
}

CACHES = {
    "default": {
        "BACKEND": "user_service.test_settings.LocMemCacheWithExpire",
        "LOCATION": "user-service-test-cache",
    }
}

CHANNEL_LAYERS = {
    "default": {
        "BACKEND": "channels.layers.InMemoryChannelLayer",
    }
}

SIMPLE_JWT = {
    **SIMPLE_JWT,  # noqa: F405
    "SIGNING_KEY": "test-jwt-signing-key-user-service-verification-32b",
}

EMAIL_BACKEND = "django.core.mail.backends.locmem.EmailBackend"
