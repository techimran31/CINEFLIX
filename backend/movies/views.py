"""
Movies app - views.
Phase 4: Movie management.

Step-by-step:
1. Import Django's render shortcut.
2. Each view renders the corresponding pure-HTML page.
"""
from django.shortcuts import render


def index(request):
    """Step 2a: Home page with hero banner (Phase 4 frontend entry)."""
    return render(request, 'index.html')


def movies_list(request):
    """Step 2b: Grid of all now-showing movies (Phase 4)."""
    return render(request, 'movies.html')


def movie_detail(request, pk):
    """Step 2c: Single movie details page; pk is the movie id (Phase 4)."""
    return render(request, 'movie_details.html')
