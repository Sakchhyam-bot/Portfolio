from rest_framework import serializers


def split_lines(text):
    """Turn a one-item-per-line text field into a clean list."""
    return [line.strip() for line in (text or "").splitlines() if line.strip()]


class LinesField(serializers.Field):
    """Read-only: exposes a newline-separated TextField as a JSON array."""

    def __init__(self, **kwargs):
        kwargs["read_only"] = True
        super().__init__(**kwargs)

    def to_representation(self, value):
        return split_lines(value)
