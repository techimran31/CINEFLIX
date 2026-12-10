"""
Bookings app - models.
Phase 7: Seat selection and locking.
Phase 8: Booking and checkout.
Phase 10: E-ticket and QR code.

Step-by-step:
1. Import Django's model base class and the built-in User.
2. Define Booking - one completed/pending order for seats at a show.
3. Define BookedSeat - links a booking to the exact seats reserved.
"""
from django.db import models
from django.contrib.auth.models import User


class Booking(models.Model):
    """Step 2: A booking created at checkout (Phase 8)."""

    # Phase 8 Step 2a: Which user made the booking
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    # Phase 8 Step 2b: Unique reference shown on the e-ticket (e.g. CF-2026-000123)
    booking_reference = models.CharField(max_length=20, unique=True)

    # Phase 8 Step 2c: When the booking was created
    created_at = models.DateTimeField(auto_now_add=True)

    # Phase 8 Step 2d: Total price of all seats in this booking
    total_amount = models.DecimalField(max_digits=8, decimal_places=2)

    # Phase 8 Step 2e: PENDING -> CONFIRMED -> CANCELLED lifecycle
    status = models.CharField(max_length=20, default='PENDING')


class BookedSeat(models.Model):
    """Step 3: One seat reserved inside a booking (Phase 7)."""

    # Phase 7 Step 3a: Which booking this seat belongs to
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='seats')

    # Phase 7 Step 3b: Which show the seat is reserved for
    show = models.ForeignKey('theatres.Show', on_delete=models.CASCADE)

    # Phase 7 Step 3c: Exact seat chosen in the seat-selection UI (Phase 7)
    seat = models.ForeignKey('theatres.Seat', on_delete=models.CASCADE)
