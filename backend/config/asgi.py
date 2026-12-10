"""
CineFlix ASGI entry point.
Phase 1: Django setup - async alternative to wsgi.py (needed later for
features like WebSockets or async views in deployment, Phase 12).
"""
import os  # Step 1: Access environment variables

# Step 2: Point to this project's settings module
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

# Step 3: Create the ASGI application object
from django.core.asgi import get_asgi_application

application = get_asgi_application()
