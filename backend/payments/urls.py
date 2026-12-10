"""
Payments app - URL routes.
Phase 9: Payment integration.

Step-by-step:
1. Import Django's path converter and this app's views.
2. Map the payment processing URL.
"""
from django.urls import path
from . import views

urlpatterns = [
    # Step 2: /payments/process/ -> payment gateway page (Phase 9)
    path('process/', views.payment_view, name='payment'),
]
