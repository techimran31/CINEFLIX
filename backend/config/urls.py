"""
CineFlix URL configuration (root).

The frontend is pure HTML kept in frontend/templates/, so every page is
served FLAT at root depth (e.g. /movies.html, /payment.html). This keeps
the pages' relative asset links (../static/...) resolving exactly the
same as when the files are opened directly from disk.

Step-by-step:
1. Import Django's admin site and rendering helpers.
2. Route 'admin/' to the Django admin site.
3. Map one flat URL per frontend page (the page's own filename).
4. Keep the app APIs mounted for future REST use.
"""
from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView

urlpatterns = [
    # Step 2: Django admin (Phase 11 - admin dashboard)
    path('admin/', admin.site.urls),

    # Step 3: every frontend page, flat, served by its own filename
    path('', TemplateView.as_view(template_name='index.html'), name='home'),
    path('index.html', TemplateView.as_view(template_name='index.html'), name='index'),
    path('movies.html', TemplateView.as_view(template_name='movies.html'), name='movies'),
    path('movie_details.html', TemplateView.as_view(template_name='movie_details.html'), name='movie_details'),
    path('theatres.html', TemplateView.as_view(template_name='theatres.html'), name='theatres'),
    path('showtimes.html', TemplateView.as_view(template_name='showtimes.html'), name='showtimes'),
    path('seat_selection.html', TemplateView.as_view(template_name='seat_selection.html'), name='seat_selection'),
    path('checkout.html', TemplateView.as_view(template_name='checkout.html'), name='checkout'),
    path('snacks.html', TemplateView.as_view(template_name='snacks.html'), name='snacks'),
    path('payment.html', TemplateView.as_view(template_name='payment.html'), name='payment'),
    path('booking_confirmation.html', TemplateView.as_view(template_name='booking_confirmation.html'), name='booking_confirmation'),
    path('my_bookings.html', TemplateView.as_view(template_name='my_bookings.html'), name='my_bookings'),
    path('login.html', TemplateView.as_view(template_name='login.html'), name='login'),
    path('register.html', TemplateView.as_view(template_name='register.html'), name='register'),
    path('profile.html', TemplateView.as_view(template_name='profile.html'), name='profile'),
    path('rewards.html', TemplateView.as_view(template_name='rewards.html'), name='rewards'),
    path('contact.html', TemplateView.as_view(template_name='contact.html'), name='contact'),

    # Step 4: keep the REST APIs available for future frontend integration
    path('api/movies/', include('movies.urls')),
    path('api/accounts/', include('accounts.urls')),
    path('api/theatres/', include('theatres.urls')),
    path('api/bookings/', include('bookings.urls')),
    path('api/payments/', include('payments.urls')),
]
