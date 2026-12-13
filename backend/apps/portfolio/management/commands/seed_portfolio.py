from pathlib import Path

from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.certificates.models import Certificate
from apps.portfolio import seed_data
from apps.portfolio.models import SiteProfile, Skill, SkillCategory, SocialLink, TimelineEntry
from apps.projects.models import Project

ASSETS = Path(settings.BASE_DIR) / "seed_assets"


def attach(instance, field_name, filename):
    """Copy a seed asset into media storage.

    Skipped when the field already points at a file that exists. A file that has
    gone missing (hosts with temporary disks wipe uploads on restart) is restored.
    """
    field = getattr(instance, field_name)
    source = ASSETS / filename
    if not source.exists() or (field and field.storage.exists(field.name)):
        return
    with source.open("rb") as handle:
        field.save(filename, File(handle), save=True)


class Command(BaseCommand):
    help = "Load the initial portfolio content. Safe to run again: existing rows are kept as they are."

    @transaction.atomic
    def handle(self, *args, **options):
        profile, created = SiteProfile.objects.get_or_create(pk=1, defaults=seed_data.PROFILE)
        attach(profile, "photo", "profile.webp")
        attach(profile, "resume", "resume.pdf")  # optional: add seed_assets/resume.pdf
        self.report("profile", created)

        for order, (platform, handle, url) in enumerate(seed_data.SOCIALS):
            _, created = SocialLink.objects.get_or_create(
                platform=platform, defaults={"handle": handle, "url": url, "order": order}
            )
            self.report(f"social link {platform}", created)

        for order, (name, description, skills) in enumerate(seed_data.SKILLS):
            category, created = SkillCategory.objects.get_or_create(
                name=name, defaults={"description": description, "order": order}
            )
            if created:
                Skill.objects.bulk_create(
                    Skill(category=category, name=skill, order=index) for index, skill in enumerate(skills)
                )
            self.report(f"skill category {name}", created)

        for order, (kind, title, organization, period, description) in enumerate(seed_data.TIMELINE):
            _, created = TimelineEntry.objects.get_or_create(
                title=title,
                defaults={
                    "kind": kind, "organization": organization, "period": period,
                    "description": description, "order": order,
                },
            )
            self.report(f"timeline entry {title}", created)

        for data in seed_data.PROJECTS:
            defaults = {key: value for key, value in data.items() if key != "slug"}
            for key in ("features", "technologies"):
                defaults[key] = "\n".join(defaults.get(key, []))
            _, created = Project.objects.get_or_create(slug=data["slug"], defaults=defaults)
            self.report(f"project {data['title']}", created)

        for order, data in enumerate(seed_data.CERTIFICATES):
            defaults = {key: value for key, value in data.items() if key not in ("title", "image")}
            certificate, created = Certificate.objects.get_or_create(
                title=data["title"], defaults={**defaults, "order": order}
            )
            attach(certificate, "image", data["image"])
            self.report(f"certificate {data['title']}", created)

    def report(self, label, created):
        self.stdout.write(f"{'created' if created else 'kept   '}  {label}")
