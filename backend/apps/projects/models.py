from django.db import models

from apps.common.validators import IMAGE_VALIDATORS


class Project(models.Model):
    class Category(models.TextChoices):
        WEB = "web", "Web Development"
        BACKEND = "backend", "Backend"
        AI_ML = "ai_ml", "AI / Machine Learning"
        OTHER = "other", "Other"

    title = models.CharField(max_length=140)
    slug = models.SlugField(max_length=160, unique=True)
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.WEB)
    period = models.CharField(max_length=40, blank=True, help_text="When it was built, e.g. Oct 2026")
    summary = models.CharField(max_length=320, help_text="One or two sentences for the project list.")
    overview = models.TextField(blank=True)
    problem = models.TextField(blank=True, help_text="What the project sets out to solve.")
    implementation = models.TextField(blank=True, help_text="How it is built.")
    features = models.TextField(blank=True, help_text="One feature per line.")
    challenges = models.TextField(blank=True, help_text="Challenges, technical decisions, known limitations.")
    technologies = models.TextField(blank=True, help_text="One technology per line.")
    code_excerpt = models.TextField(blank=True, help_text="Optional short excerpt of real code from the repository.")
    code_excerpt_path = models.CharField(max_length=160, blank=True, help_text="File the excerpt comes from.")
    thumbnail = models.ImageField(upload_to="projects/", blank=True, validators=IMAGE_VALIDATORS)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    order = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers appear first.")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-is_featured", "order", "title"]

    def __str__(self):
        return self.title


class ProjectImage(models.Model):
    project = models.ForeignKey(Project, related_name="images", on_delete=models.CASCADE)
    image = models.ImageField(upload_to="projects/", validators=IMAGE_VALIDATORS)
    caption = models.CharField(max_length=200, blank=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.caption or f"Screenshot of {self.project}"
