from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator

MAX_IMAGE_BYTES = 5 * 1024 * 1024
MAX_PDF_BYTES = 10 * 1024 * 1024

# Raster formats only. SVG is excluded on purpose: it can carry scripts.
image_extensions = FileExtensionValidator(["jpg", "jpeg", "png", "webp"])
pdf_extension = FileExtensionValidator(["pdf"])


def validate_image_size(file):
    if file.size > MAX_IMAGE_BYTES:
        raise ValidationError("Images must be 5 MB or smaller.")


def validate_pdf(file):
    """Check size and the PDF magic number, not just the file name."""
    if file.size > MAX_PDF_BYTES:
        raise ValidationError("PDF files must be 10 MB or smaller.")
    position = file.tell()
    file.seek(0)
    header = file.read(5)
    file.seek(position)
    if header != b"%PDF-":
        raise ValidationError("This file is not a valid PDF.")


IMAGE_VALIDATORS = [image_extensions, validate_image_size]
PDF_VALIDATORS = [pdf_extension, validate_pdf]
