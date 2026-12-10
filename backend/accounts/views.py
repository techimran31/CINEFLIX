"""
Accounts app - views.
Phase 3: User registration and login.

Step-by-step:
1. Import Django's render shortcut to serve HTML templates.
2. Each view below renders the corresponding pure-HTML page from
   frontend/templates/.
"""
from django.shortcuts import render


def login_view(request):
    """Step 2a: Render the login page (Phase 3)."""
    return render(request, 'login.html')


def register_view(request):
    """Step 2b: Render the registration page (Phase 3)."""
    return render(request, 'register.html')


def profile_view(request):
    """Step 2c: Render the user profile page (Phase 3)."""
    return render(request, 'profile.html')
