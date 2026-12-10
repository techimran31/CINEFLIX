"""
Accounts app - models.
Phase 3: User registration and login.

Step-by-step:
1. Import Django's model base class.
2. Extend Django's built-in User with extra profile fields.
"""
from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):
    """Step 3: Extra information stored for each registered user."""

    # Step 3a: One-to-one link so every User has exactly one profile
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    # Step 3b: Phone number used for booking confirmations
    phone_number = models.CharField(max_length=15, blank=True)

    # Step 3c: Optional profile picture (requires Pillow - in requirements.txt)
    avatar = models.ImageField(upload_to='profiles/', blank=True, null=True)
