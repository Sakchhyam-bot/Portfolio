from django.db import models

from apps.common.validators import IMAGE_VALIDATORS, PDF_VALIDATORS


class Certificate(models.Model):
    class Category(models.TextChoices):
        AI_ML = "ai_ml", "AI / Machine Learning"
        PROGRAMMING = "programming", "Programming"
        PYTHON = "python", "Python"
        WEB = "web", "Web Development"
        CLOUD = "cloud", "Cloud Computing"
        OTHER = "other", "Other"

    title = models.CharField(max_length=200)
    issuer = models.CharField(max_length=160, help_text="Organisation that authorised the course.")
    platform = models.CharField(max_length=80, blank=True, help_text="Where it was taken, e.g. Coursera")
    issued_on = models.DateField()
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.OTHER)
    image = models.ImageField(upload_to="certificates/", blank=True, validators=IMAGE_VALIDATORS)
    document = models.FileField(
        upload_to="certificates/", blank=True, validators=PDF_VALIDATORS, help_text="Optional PDF copy."
    )
    credential_id = models.CharField(max_length=80, blank=True)
    verify_url = models.URLField(blank=True, help_text="The issuer's own verification page. Never guess this.")
    skills = models.TextField(blank=True, help_text="One per line.")
    is_published = models.BooleanField(default=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "-issued_on"]

    def __str__(self):
        return f"{self.title} ({self.issuer})"
