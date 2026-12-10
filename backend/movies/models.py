"""
Movies app - models.
Phase 4: Movie management.

Step-by-step:
1. Import Django's model base class.
2. Define the Movie model - one row per movie shown on the platform.
"""
from django.db import models


class Movie(models.Model):
    """Step 2: A movie that theatres can schedule shows for."""

    # Step 2a: Movie title, e.g. "Inception"
    title = models.CharField(max_length=255)

    # Step 2b: Plot summary shown on the movie details page
    description = models.TextField()

    # Step 2c: Runtime in minutes, used to build show timings (Phase 6)
    duration_minutes = models.IntegerField()

    # Step 2d: Release date shown on movie cards
    release_date = models.DateField()

    # Step 2e: Genre used for filtering on the movies page
    genre = models.CharField(max_length=100)

    # Step 2f: User rating from 0.0 to 10.0
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0.0)

    # Step 2g: Poster image uploaded per movie (requires Pillow)
    poster = models.ImageField(upload_to='movies/', blank=True, null=True)
