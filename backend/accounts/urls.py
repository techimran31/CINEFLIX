"""
Accounts app - URL routes.
Phase 3: User registration and login.

Step-by-step:
1. Import Django's path converter and this app's views.
2. Map each URL to its view function.
"""
from django.urls import path
from . import views

urlpatterns = [
    # Step 2a: /accounts/login/ -> login page (Phase 3)
    path('login/', views.login_view, name='login'),
    # Step 2b: /accounts/register/ -> registration page (Phase 3)
    path('register/', views.register_view, name='register'),
    # Step 2c: /accounts/profile/ -> user profile page (Phase 3)
    path('profile/', views.profile_view, name='profile'),
]
