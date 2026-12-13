# Run the site on your computer

You need three things installed:

- **Python 3.12** or newer
- **Node.js 22** or newer
- **Docker Desktop** (used only to run PostgreSQL)

You will run two servers: Django (the API) and Vite (the React site).

## 1. Start PostgreSQL

From the project folder:

```bash
docker compose up -d db
```

This starts PostgreSQL on port **5434** with the database, user and password all set to `portfolio`. These are for local use only.

## 2. Start the Django API

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```bash
# Windows (PowerShell)
.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate
```

Install the packages and create your settings file:

```bash
pip install -r requirements.txt

# Windows: copy .env.example .env
cp .env.example .env
```

Open `backend/.env` and set these values for local development:

```ini
DJANGO_SECRET_KEY=any-long-random-text-for-local-use
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
DATABASE_URL=postgres://portfolio:portfolio@127.0.0.1:5434/portfolio
FRONTEND_URL=http://localhost:5173
CORS_ALLOWED_ORIGINS=http://localhost:5173
CSRF_TRUSTED_ORIGINS=
SERVE_MEDIA=True
NUM_PROXIES=0
SECURE_SSL_REDIRECT=False
```

Create the tables, load the content, and create your admin login:

```bash
python manage.py migrate
python manage.py createcachetable
python manage.py seed_portfolio
python manage.py createsuperuser
```

Start the server:

```bash
python manage.py runserver
```

The API is now at <http://127.0.0.1:8000/api/site/> and the admin at <http://127.0.0.1:8000/admin/>.

## 3. Start the React site

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>. The site talks to Django automatically; no extra settings are needed in development.

## Every day after that

```bash
docker compose up -d db                              # terminal 1
cd backend && source .venv/bin/activate && python manage.py runserver
cd frontend && npm run dev                           # terminal 2
```

## Useful commands

| What | Command |
| --- | --- |
| Run backend tests | `cd backend && python manage.py test apps` |
| Check frontend code | `cd frontend && npm run lint` |
| Production build of the frontend | `cd frontend && npm run build` |
| After changing a model | `python manage.py makemigrations && python manage.py migrate` |
| Stop PostgreSQL | `docker compose down` |
| Run the API in Docker too | `docker compose --profile full up --build` |

## If something goes wrong

- **"connection refused" from Django**: PostgreSQL is not running. Run `docker compose up -d db`.
- **The site shows "Could not load"**: the Django server is not running on port 8000.
- **Port 5173 or 8000 already in use**: another copy is still running. Close it, or use `npm run dev -- --port 5174`.
- **Contact emails**: without SMTP settings, notification emails are printed in the Django terminal instead of being sent. Messages are always saved and appear in the dashboard.
