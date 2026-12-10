"""
Theatres app - models.
Phase 5: City and theatre management.
Phase 6: Screens, seats and show timings.

Step-by-step:
1. Import Django's model base class.
2. Define Theatre (Phase 5).
3. Define Screen (Phase 6) - each theatre has one or more screens.
4. Define Seat (Phase 6) - seats belong to a screen with a row and number.
5. Define Show (Phase 6) - a movie screened on a screen at a specific time.
"""
from django.db import models


class Theatre(models.Model):
    """Step 2: A partner cinema located in a city (Phase 5)."""

    # Step 2a: Theatre name, e.g. "PVR Phoenix"
    name = models.CharField(max_length=255)

    # Step 2b: City used for the city selector on the frontend
    city = models.CharField(max_length=100)

    # Step 2c: Full street address
    address = models.TextField()

    # Step 2d: How many screens/auditoriums the theatre has
    total_screens = models.IntegerField(default=1)


class Screen(models.Model):
    """Step 3: One auditorium inside a theatre (Phase 6)."""

    # Phase 6 Step 3a: Which theatre this screen belongs to
    theatre = models.ForeignKey(Theatre, on_delete=models.CASCADE, related_name='screens')

    # Phase 6 Step 3b: Screen label, e.g. "Screen 1"
    name = models.CharField(max_length=50)


class Seat(models.Model):
    """Step 4: A single bookable seat inside a screen (Phase 6)."""

    # Phase 6 Step 4a: Which screen the seat belongs to
    screen = models.ForeignKey(Screen, on_delete=models.CASCADE, related_name='seats')

    # Phase 6 Step 4b: Row letter, e.g. "A", "B", "C"
    row = models.CharField(max_length=5)

    # Phase 6 Step 4c: Seat number within the row, e.g. 1..20
    number = models.IntegerField()

    # Phase 6 Step 4d: Price category, e.g. REGULAR / PREMIUM / RECLINER
    seat_type = models.CharField(max_length=20, default='REGULAR')


class Show(models.Model):
    """Step 5: A scheduled screening of a movie on a screen (Phase 6)."""

    # Phase 6 Step 5a: Which movie is being screened
    movie = models.ForeignKey('movies.Movie', on_delete=models.CASCADE, related_name='shows')

    # Phase 6 Step 5b: Which screen hosts the show
    screen = models.ForeignKey(Screen, on_delete=models.CASCADE, related_name='shows')

    # Phase 6 Step 5c: Date and start time of the show
    start_time = models.DateTimeField()

    # Phase 6 Step 5d: Ticket price for this show
    price = models.DecimalField(max_digits=6, decimal_places=2)
