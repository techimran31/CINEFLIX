"""
CineFlix WSGI entry point.
Phase 1: Django setup - used by application servers (e.g. Gunicorn) in
deployment (Phase 12).
"""
import os  # Step 1: Access environment variables

# Step 2: Point to this project's settings module
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

# Step 3: Create the WSGI application object the server will call
from django.core.wsgi import get_wsgi_application

application = get_wsgi_application()
