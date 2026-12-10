"""
Payments app - views.
Phase 9: Payment integration (gateway page; Stripe listed in requirements.txt).
Phase 12: Related frontend pieces for the payment step.

Step-by-step:
1. Import Django's render shortcut.
2. Render the payment gateway page.
"""
from django.shortcuts import render


def payment_view(request):
    """Step 2: Payment gateway page shown after checkout (Phase 9)."""
    return render(request, 'payment.html')
