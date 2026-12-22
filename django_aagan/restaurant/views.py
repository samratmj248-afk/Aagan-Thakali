from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import render
from .models import Announcement, Dish, TableBooking


def home(request):
    dishes = Dish.objects.filter(is_featured=True)
    announcement = Announcement.objects.filter(is_active=True).first()
    return render(
        request,
        "restaurant/home.html",
        {
            "dishes": dishes,
            "announcement": announcement,
            "whatsapp_number": settings.WHATSAPP_NUMBER,
        },
    )


def book_table_api(request):
    if request.method == "POST":
        name = request.POST.get("guest_name", "").strip()
        phone = request.POST.get("phone", "").strip()
        guests = int(request.POST.get("guests_count", 2) or 2)
        notes = request.POST.get("notes", "").strip()
        if name and phone:
            TableBooking.objects.create(
                guest_name=name,
                phone=phone,
                guests_count=guests,
                notes=notes,
            )
            return JsonResponse({"ok": True})
    return JsonResponse({"ok": False}, status=400)


def manifest_json(request):
    return JsonResponse(
        {
            "name": "Aagan Thakali & Restaurant",
            "short_name": "Aagan Thakali",
            "start_url": "/",
            "display": "standalone",
            "background_color": "#faf7f0",
            "theme_color": "#18421f",
            "icons": [
                {
                    "src": "/static/images/aagan-logo.jpg",
                    "sizes": "512x512",
                    "type": "image/jpeg",
                }
            ],
        }
    )
