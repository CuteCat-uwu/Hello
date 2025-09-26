from django.urls import path
from . import views

urlpatterns = [
    path("add/", views.add_farmer, name="add_farmer"),
    path("success/", views.success_page, name="success_page"),
     # --- NEW URL PATTERN ---
    path("all/", views.show_farmers, name="show_farmers"),
]