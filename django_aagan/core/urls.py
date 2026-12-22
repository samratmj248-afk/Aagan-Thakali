from django.contrib import admin
from django.urls import path
from restaurant import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", views.home, name="home"),
    path("api/book/", views.book_table_api, name="book_table_api"),
    path("manifest.json", views.manifest_json, name="manifest_json"),
]
