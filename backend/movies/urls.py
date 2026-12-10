"""
Movies app - URL routes.
Phase 4: Movie management.

Step-by-step:
1. Import Django's path converter and this app's views.
2. Map home, movie list and movie detail URLs.
"""
from django.urls import path
from . import views

urlpatterns = [
    # Step 2a: / -> home page
    path('', views.index, name='home'),
    # Step 2b: /movies/ -> list of all movies (Phase 4)
    path('movies/', views.movies_list, name='movies'),
    # Step 2c: /movies/5/ -> details page for movie with id=5 (Phase 4)
    path('movies/<int:pk>/', views.movie_detail, name='movie_detail'),
]
