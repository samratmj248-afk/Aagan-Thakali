from django.contrib import admin
from unfold.admin import ModelAdmin
from .models import Announcement, Dish, TableBooking


@admin.register(Dish)
class DishAdmin(ModelAdmin):
    list_display = ("name", "category", "price", "is_featured")
    list_filter = ("category", "is_featured")
    search_fields = ("name", "description")


@admin.register(Announcement)
class AnnouncementAdmin(ModelAdmin):
    list_display = ("title", "is_active", "created_at")
    list_filter = ("is_active",)


@admin.register(TableBooking)
class TableBookingAdmin(ModelAdmin):
    list_display = ("guest_name", "phone", "guests_count", "created_at")
    search_fields = ("guest_name", "phone")
