"""
Bookings app - URL routes.
Phase 6-8 + 10: The full booking flow in visiting order.

Step-by-step:
1. Import Django's path converter and this app's views.
2. Map each step of the flow: showtimes -> seats -> checkout -> ticket.
"""
from django.urls import path
from . import views

urlpatterns = [
    # Step 2a: /bookings/showtimes/ -> pick a show time (Phase 6)
    path('showtimes/', views.showtimes, name='showtimes'),
    # Step 2b: /bookings/seats/ -> select and lock seats (Phase 7)
    path('seats/', views.seat_selection, name='seat_selection'),
    # Step 2c: /bookings/checkout/ -> review and confirm order (Phase 8)
    path('checkout/', views.checkout, name='checkout'),
    # Step 2d: /bookings/confirmation/ -> e-ticket with QR code (Phase 10)
    path('confirmation/', views.booking_confirmation, name='booking_confirmation'),
    # Step 2e: /bookings/my-bookings/ -> user's booking history (Phase 8)
    path('my-bookings/', views.my_bookings, name='my_bookings'),
]
