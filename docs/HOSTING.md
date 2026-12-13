# Put the site online for free

The site has three parts, and each one goes to a service with a free plan:

| Part | Service | Why |
| --- | --- | --- |
| React frontend | **Netlify** | sakchhyam.live is already hosted here |
| Django API | **Render** (free web service) | Runs the included Dockerfile; the EduNepal demo already uses Render |
| PostgreSQL | **Neon** (free plan) | A free database that does not expire |

Netlify cannot run Django or PostgreSQL. It only serves the built React files, which is why the API lives on Render.

> Free plans change. Check each service's pricing page before you start.

## The site works before the API exists

The repository includes a saved copy of the content (`frontend/src/data/snapshot.json`) and the seeded images (`frontend/public/seed/`). Netlify can therefore build and show every page from `main` even with no API deployed. Until the API is deployed and `VITE_API_URL` is set in Netlify, two things do not work: the **contact form** (it shows an error instead of sending) and the **dashboard login**. Steps 1 to 3 below fix that.

## What "free" costs you

Read this before deciding. None of it stops the site from working.

1. **The API sleeps when idle.** Render's free plan stops the server after a period without traffic, and the next request takes up to a minute to wake it. Visitors do not see this on normal pages, because the frontend build includes a snapshot of the content. They may notice it when sending a contact message after a quiet period: the button shows "Sending…" for longer.
2. **Uploaded files are not permanent.** Render's free plan has no permanent disk, so files uploaded in the admin (a new certificate image, a resume) disappear when the server restarts. Text content is safe because it lives in the database. The fix is simple: put the file in `backend/seed_assets/` and push it. Files there are restored automatically on every start. See [CONTENT.md](CONTENT.md).
3. **Rebuild the frontend after editing content.** The snapshot is taken when Netlify builds. Visitors still get fresh content a moment after the page opens, but to refresh the snapshot use *Deploys > Trigger deploy* in Netlify.

If these limits become annoying, a paid Render instance with a disk, or a small VPS running `docker compose`, removes all three.

## Step 1: Create the database (Neon)

1. Sign up at <https://neon.tech> and create a project. Pick a region close to your Render region.
2. Copy the **connection string**. It looks like `postgresql://user:password@ep-something.aws.neon.tech/neondb?sslmode=require`.
3. Keep it private. It goes into Render in the next step and nowhere else.

## Step 2: Deploy the API (Render)

1. Sign up at <https://render.com> and choose **New > Web Service**.
2. Connect the GitHub repository and pick the branch you want to deploy.
3. Settings:
   - **Root Directory:** `backend`
   - **Runtime / Language:** Docker
   - **Instance type:** Free
   - **Health Check Path:** `/healthz/`
4. Add these environment variables:

| Key | Value |
| --- | --- |
| `DJANGO_SECRET_KEY` | A long random string. Generate one with `python -c "import secrets; print(secrets.token_urlsafe(64))"` |
| `DJANGO_DEBUG` | `False` |
| `DJANGO_ALLOWED_HOSTS` | `.onrender.com` |
| `DATABASE_URL` | The Neon connection string |
| `FRONTEND_URL` | `https://sakchhyam.live` |
| `CORS_ALLOWED_ORIGINS` | `https://sakchhyam.live,https://www.sakchhyam.live` |
| `CORS_ALLOWED_ORIGIN_REGEXES` | `^https://.*\.netlify\.app$` (lets Netlify preview addresses call the API while testing) |
| `CSRF_TRUSTED_ORIGINS` | `https://YOUR-SERVICE.onrender.com` |
| `SERVE_MEDIA` | `True` |
| `NUM_PROXIES` | `1` |
| `DJANGO_SUPERUSER_USERNAME` | Your admin username |
| `DJANGO_SUPERUSER_PASSWORD` | A strong password, at least 10 characters |
| `DJANGO_SUPERUSER_EMAIL` | Your email |

5. Click **Create Web Service**. On every start the container runs the database migrations, loads the initial content if the database is empty, and creates the admin account if it does not exist.
6. When it is live, open `https://YOUR-SERVICE.onrender.com/api/site/`. You should see JSON.
7. Sign in at `https://YOUR-SERVICE.onrender.com/admin/`. Then **delete `DJANGO_SUPERUSER_PASSWORD`** from the Render environment; it is not needed again.

The repository also has a `render.yaml` blueprint with the same settings if you prefer *New > Blueprint*.

### Optional: email notifications

To get an email for each contact message, add SMTP settings. With Gmail, create an *App password* in your Google account and set:

| Key | Value |
| --- | --- |
| `EMAIL_HOST` | `smtp.gmail.com` |
| `EMAIL_PORT` | `587` |
| `EMAIL_HOST_USER` | your Gmail address |
| `EMAIL_HOST_PASSWORD` | the app password |
| `DEFAULT_FROM_EMAIL` | your Gmail address |
| `CONTACT_NOTIFY_EMAIL` | where notifications should arrive |

Without these, messages are still saved and visible in the dashboard.

## Step 3: Test the frontend without touching the live site

The current sakchhyam.live keeps running from the `main` branch during all of this.

1. In `netlify.toml`, change the sitemap address to your Render address:
   `to = "https://YOUR-SERVICE.onrender.com/sitemap.xml"`
2. In Netlify, open the existing site, then **Site configuration > Environment variables** and add:
   - `VITE_API_URL` = `https://YOUR-SERVICE.onrender.com/api`
   - `VITE_SITE_URL` = `https://sakchhyam.live`
3. Open a pull request from the `rebuild/react-django` branch into `main`. Netlify builds a **Deploy Preview** at its own address and posts the link on the pull request. (If previews are off, enable them under *Site configuration > Build & deploy > Branches and deploy contexts*.)
4. Test the preview: every page, the project filters, a certificate, the contact form, and `/dashboard`.

## Step 4: Go live

1. Merge the pull request into `main`. Netlify reads `netlify.toml`, builds `frontend/`, and publishes it to sakchhyam.live. No DNS change is needed.
2. Check the live site, then send yourself a message through the contact form.

**To undo:** in Netlify open **Deploys**, pick the last deploy of the old site, and click **Publish deploy**. The old site is back in seconds.

## Optional: use api.sakchhyam.live

The `onrender.com` address works fine. For a cleaner address, add `api.sakchhyam.live` as a custom domain in Render, create the CNAME record it shows you at name.com, and then update `DJANGO_ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS`, `VITE_API_URL` and the sitemap line in `netlify.toml`.

## Checklist after going live

- [ ] `https://sakchhyam.live/projects/taskflow-api` opens directly and survives a refresh
- [ ] `https://sakchhyam.live/sitemap.xml` lists the pages
- [ ] The contact form saves a message and it appears in `/dashboard`
- [ ] `DJANGO_DEBUG` is `False` and `DJANGO_SUPERUSER_PASSWORD` has been removed
- [ ] No `.env` file was committed
