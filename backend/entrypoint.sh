#!/bin/sh
# Container start: bring the database and static files up to date, then serve.
set -e
python manage.py migrate --noinput
python manage.py createcachetable
python manage.py collectstatic --noinput
# Loads the initial content on first start and restores any missing seed files.
python manage.py seed_portfolio
# Hosts without a shell (free plans) can create the admin account from env vars.
if [ -n "$DJANGO_SUPERUSER_USERNAME" ] && [ -n "$DJANGO_SUPERUSER_PASSWORD" ]; then
  python manage.py createsuperuser --noinput --email "${DJANGO_SUPERUSER_EMAIL:-admin@example.com}" 2>/dev/null \
    || echo "Admin account already exists, leaving it unchanged."
fi
exec gunicorn config.wsgi:application --bind "0.0.0.0:${PORT:-8000}" --workers "${WEB_CONCURRENCY:-2}" --access-logfile -
