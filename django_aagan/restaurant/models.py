from django.db import models


class Dish(models.Model):
    CATEGORY_CHOICES = [
        ("Thakali & Local", "Thakali & Local"),
        ("Starters", "Starters"),
        ("Indian & Tandoori", "Indian & Tandoori"),
        ("Mo:Mo & Chowmein", "Mo:Mo & Chowmein"),
        ("Drinks & Tea", "Drinks & Tea"),
    ]

    name = models.CharField(max_length=120)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    price = models.CharField(max_length=50)
    description = models.TextField()
    is_featured = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["category", "name"]
        verbose_name_plural = "Dishes"

    def __str__(self) -> str:
        return f"{self.name} ({self.price})"


class Announcement(models.Model):
    title = models.CharField(max_length=160)
    message = models.TextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title


class TableBooking(models.Model):
    guest_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=30)
    guests_count = models.PositiveIntegerField(default=2)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.guest_name} ({self.guests_count} guests)"
