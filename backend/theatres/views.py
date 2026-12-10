"""
Theatres app - views.
Phase 5: City and theatre management.

Step-by-step:
1. Import Django's render shortcut.
2. Render the theatres listing page (cities + partner theatres).
"""
from django.shortcuts import render


def theatres_list(request):
    """Step 2: Partner theatres page, filterable by city (Phase 5)."""
    return render(request, 'theatres.html')
