# Sakchhyam Rupakheti: Portfolio

Personal portfolio for [sakchhyam.live](https://sakchhyam.live/). A React frontend and a Django REST API, with all content (profile, projects, certificates, skills, resume) editable from an admin instead of in code.

| Part | Stack | Folder |
| --- | --- | --- |
| Frontend | React 19, Vite, Tailwind CSS 4, React Router, Axios, Framer Motion, Lucide | `frontend/` |
| Backend | Python, Django 5.2, Django REST Framework, SimpleJWT | `backend/` |
| Database | PostgreSQL | via `DATABASE_URL` |

## Documentation

- **[docs/GETTING_STARTED.md](docs/GETTING_STARTED.md)**: run the site on your computer.
- **[docs/HOSTING.md](docs/HOSTING.md)**: put it online for free (Netlify + Render + Neon) without breaking the current site.
- **[docs/CONTENT.md](docs/CONTENT.md)**: edit content, and the list of details that still need to be filled in.

## Pages

`/` home · `/about` · `/projects` · `/projects/:slug` · `/skills` · `/certificates` · `/resume` · `/contact` · `/dashboard` (message inbox, login required) · custom 404.

## Project layout

```
frontend/
  src/
    components/   layout/, ui/, projects/, certificates/, ContactForm, ErrorBoundary
    pages/        one file per route
    hooks/        useResource (fetch once + cache), useData, useSeo, useTheme
    services/     api.js (Axios client, token refresh), tokens.js
    data/         site.js (nav + SEO defaults), snapshot.json (written at build time)
    utils/
  scripts/snapshot.mjs   saves API content into the build for an instant first paint
backend/
  config/         settings, urls, wsgi
  apps/
    portfolio/    profile, social links, skills, timeline, achievements, sitemap, seed command
    projects/     projects and screenshots
    certificates/ certificates
    contact/      contact form endpoint and the staff inbox API
    accounts/     JWT login for staff
    common/       pagination, upload validators, shared serializer fields
  seed_assets/    profile photo and certificate images loaded by the seed command
```

## API

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/site/` | public | Profile, social links, skills, timeline, achievements |
| GET | `/api/projects/` | public | Projects. `?category=`, `?featured=true`, `?search=`, `?page=` |
| GET | `/api/projects/<slug>/` | public | One project with screenshots |
| GET | `/api/certificates/` | public | Certificates. `?category=` |
| POST | `/api/contact/` | public, 5 per hour per IP | Save a contact message and notify by email |
| POST | `/api/auth/token/` | staff credentials | Get JWT access and refresh tokens |
| POST | `/api/auth/token/refresh/` | refresh token | New access token |
| GET | `/api/admin/messages/` | staff JWT | Inbox, paginated. `stats/` returns totals |
| PATCH, DELETE | `/api/admin/messages/<id>/` | staff JWT | Mark read or unread, delete |
| GET | `/sitemap.xml`, `/healthz/` | public | Sitemap for search engines, health check |

## Decisions worth knowing

- **Django Admin manages content.** It already does uploads, permissions and validation well, so it was not rebuilt in React. The React `/dashboard` only covers what is useful on a phone: reading contact messages.
- **API endpoints are closed by default.** The default permission is staff-only; public views opt in explicitly.
- **Contact form protection:** server-side validation, a hidden honeypot field, and a per-IP rate limit stored in the database so it holds across server processes.
- **Uploads are checked:** images must be JPG, PNG or WebP up to 5 MB; PDFs are verified by their file signature, not only their name.
- **Lists as plain text:** technologies and features are stored one per line, which is easy to edit in the admin and avoids extra tables and queries.
- **Build-time snapshot:** the frontend build saves the current API content so pages paint immediately even when a free server is waking up, then refreshes from the live API.

## Tests

```bash
cd backend
python manage.py test apps
```
