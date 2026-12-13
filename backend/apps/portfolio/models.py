from django.db import models

from apps.common.validators import IMAGE_VALIDATORS, PDF_VALIDATORS


class SiteProfile(models.Model):
    """Single row holding everything about the site owner."""

    class Availability(models.TextChoices):
        OPEN = "open", "Open to work"
        LIMITED = "limited", "Limited availability"
        UNAVAILABLE = "unavailable", "Not available"

    full_name = models.CharField(max_length=120)
    headline = models.CharField(max_length=200, help_text="One line shown under the name.")
    intro = models.TextField(help_text="Short introduction for the home page.")
    focus = models.CharField(max_length=300, blank=True, help_text="What you are working on right now.")
    location = models.CharField(max_length=120, blank=True)
    availability = models.CharField(max_length=20, choices=Availability.choices, default=Availability.OPEN)
    availability_note = models.CharField(
        max_length=160, blank=True, help_text="e.g. Internships and junior developer roles"
    )
    about_lead = models.CharField(max_length=200, blank=True, help_text="Heading of the About page.")
    about = models.TextField(blank=True, help_text="About page body. Separate paragraphs with a blank line.")
    goals = models.TextField(blank=True, help_text="Interests and goals. Separate paragraphs with a blank line.")
    photo = models.ImageField(upload_to="profile/", blank=True, validators=IMAGE_VALIDATORS)
    resume = models.FileField(upload_to="resume/", blank=True, validators=PDF_VALIDATORS, help_text="PDF only.")
    email = models.EmailField(blank=True, help_text="Public contact email. Leave empty to hide it.")
    meta_description = models.CharField(max_length=300, blank=True, help_text="Search engine description.")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Site profile"
        verbose_name_plural = "Site profile"

    def __str__(self):
        return self.full_name

    def save(self, *args, **kwargs):
        self.pk = 1  # enforce a single row
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        return cls.objects.filter(pk=1).first()


class SocialLink(models.Model):
    class Platform(models.TextChoices):
        GITHUB = "github", "GitHub"
        LINKEDIN = "linkedin", "LinkedIn"
        INSTAGRAM = "instagram", "Instagram"
        WHATSAPP = "whatsapp", "WhatsApp"
        OTHER = "other", "Other"

    platform = models.CharField(max_length=20, choices=Platform.choices)
    handle = models.CharField(max_length=120, help_text="Text shown to visitors, e.g. @username")
    url = models.URLField()
    order = models.PositiveSmallIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.get_platform_display()}: {self.handle}"


class SkillCategory(models.Model):
    name = models.CharField(max_length=80, unique=True)
    description = models.CharField(max_length=240, blank=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "Skill categories"

    def __str__(self):
        return self.name


class Skill(models.Model):
    category = models.ForeignKey(SkillCategory, related_name="skills", on_delete=models.CASCADE)
    name = models.CharField(max_length=80)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        constraints = [models.UniqueConstraint(fields=["category", "name"], name="unique_skill_per_category")]

    def __str__(self):
        return self.name


class TimelineEntry(models.Model):
    class Kind(models.TextChoices):
        EDUCATION = "education", "Education"
        MILESTONE = "milestone", "Milestone"

    kind = models.CharField(max_length=20, choices=Kind.choices, default=Kind.MILESTONE)
    title = models.CharField(max_length=160)
    organization = models.CharField(max_length=160, blank=True)
    period = models.CharField(max_length=60, blank=True, help_text="Free text, e.g. Nov 2025 or 2023 – present")
    description = models.TextField(blank=True)
    order = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers appear first.")

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "Timeline entries"

    def __str__(self):
        return self.title


class Achievement(models.Model):
    title = models.CharField(max_length=160)
    issuer = models.CharField(max_length=160, blank=True)
    date = models.DateField(null=True, blank=True)
    description = models.TextField(blank=True)
    url = models.URLField(blank=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "-date"]

    def __str__(self):
        return self.title
