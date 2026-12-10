"""
Payments app - models.
Phase 9: Payment integration.

Step-by-step:
1. Import Django's model base class and the Booking model.
2. Define Payment - one payment attempt/record for a booking.
"""
from django.db import models
from bookings.models import Booking


class Payment(models.Model):
    """Step 2: Payment record created once the gateway responds (Phase 9)."""

    # Phase 9 Step 2a: One payment belongs to exactly one booking
    booking = models.OneToOneField(Booking, on_delete=models.CASCADE)

    # Phase 9 Step 2b: Method used, e.g. CARD / UPI / NETBANKING
    payment_method = models.CharField(max_length=50)

    # Phase 9 Step 2c: Transaction id returned by the payment gateway
    transaction_id = models.CharField(max_length=100)

    # Phase 9 Step 2d: Amount charged (must match booking.total_amount)
    amount = models.DecimalField(max_digits=8, decimal_places=2)

    # Phase 9 Step 2e: SUCCESS / FAILED / REFUNDED status
    status = models.CharField(max_length=20)

    # Phase 9 Step 2f: Timestamp recorded automatically
    timestamp = models.DateTimeField(auto_now_add=True)
