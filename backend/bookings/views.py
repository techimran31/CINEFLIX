"""
Bookings app - views.
Phase 6: Show timings page.
Phase 7: Seat selection and locking.
Phase 8: Booking and checkout.
Phase 10: E-ticket and QR code.

Step-by-step:
1. Import Django's render shortcut.
2. One view per step of the booking flow, in the order users visit them.
"""
from django.shortcuts import render


def showtimes(request):
    """Step 2a: Show timings for a chosen movie/theatre (Phase 6)."""
    return render(request, 'showtimes.html')


def seat_selection(request):
    """Step 2b: Seat map where users pick seats and seats get locked
    while they complete the booking (Phase 7)."""
    return render(request, 'seat_selection.html')


def checkout(request):
    """Step 2c: Review order summary before payment (Phase 8)."""
    return render(request, 'checkout.html')


def booking_confirmation(request):
    """Step 2d: Confirmed e-ticket page with QR code (Phase 10)."""
    return render(request, 'booking_confirmation.html')


def my_bookings(request):
    """Step 2e: List of the logged-in user's past bookings (Phase 8)."""
    return render(request, 'my_bookings.html')
