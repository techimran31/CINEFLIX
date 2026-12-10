"""
Theatres app - URL routes.
Phase 5: City and theatre management.

Step-by-step:
1. Import Django's path converter and this app's views.
2. Map the theatres listing URL.
"""
from django.urls import path
from . import views

urlpatterns = [
    # Step 2: /theatres/ -> list of partner theatres by city (Phase 5)
    path('', views.theatres_list, name='theatres'),
]
