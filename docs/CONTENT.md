# Editing content

## Where to edit

Sign in to the Django admin at `https://YOUR-API-ADDRESS/admin/` (locally: <http://127.0.0.1:8000/admin/>).

| To change | Go to |
| --- | --- |
| Name, headline, introduction, current focus, photo | Site profile |
| Availability status and note | Site profile > Availability |
| About page text, interests and goals | Site profile > About page |
| Resume PDF, public email | Site profile > Resume and contact |
| GitHub, LinkedIn, Instagram, WhatsApp links | Social links |
| Skills and their categories | Skill categories |
| Education and development journey | Timeline entries |
| Achievements | Achievements |
| Projects, screenshots, featured projects | Projects |
| Certificates, images, PDFs, verification links | Certificates |
| Contact messages | Contact messages, or `/dashboard` on the site |

Text fields that hold lists (technologies, features) take **one item per line**. Long text is split into paragraphs on **blank lines**.

## Files on free hosting

On Render's free plan, files uploaded through the admin are lost when the server restarts. To make a file permanent, add it to the repository instead:

- **Resume:** save it as `backend/seed_assets/resume.pdf` and push. It is attached to the profile on the next start.
- **Photo and certificate images:** the current ones are already in `backend/seed_assets/` and are restored automatically.

## Details that still need to be filled in

These were not on the previous site, so they were left empty instead of guessed. Empty fields are simply not shown.

| Missing | Where to add it |
| --- | --- |
| College or university name, and the years of the BSc CSIT | Timeline entries > BSc CSIT > Organization and Period |
| Public email address | Site profile > Email |
| Resume PDF | `backend/seed_assets/resume.pdf` (or Site profile > Resume) |
| EduNepal AI repository link | Projects > EduNepal AI > GitHub URL. The old site linked only to the GitHub profile |
| Project screenshots | Projects > (project) > Thumbnail and Screenshots |
| Dates for EduNepal AI | Projects > EduNepal AI > Period |

## What changed from the previous site

Project descriptions were rewritten from the actual code in each repository. Where the old text did not match the code, the code won:

- **Blog Platform** uses Django class-based views and templates with session login. The old text said Django REST Framework and JWT.
- **JWT Authentication** signs tokens by hand with PyJWT. The old text said SimpleJWT with a refresh flow.
- **Django REST Framework API** uses function-based views. The old text mentioned viewsets, routers and permissions.
- **Book Store** runs on PostgreSQL in Docker with django-allauth. The old text said SQLite.
- **TaskFlow API**, **SimpleJWT Demo** and **Django Basics** were on GitHub but not on the site, and were added.
- The "10+ projects" and "∞ curiosity" stat boxes were dropped; the projects page shows the real list.
- "Fundamentals of Deep Learning" was filed under Computer Science; all three certificates are now under AI / Machine Learning.
- The EduNepal AI demo link was a shortened `lnkd.in` link; it now points straight to the Render address it redirected to.
