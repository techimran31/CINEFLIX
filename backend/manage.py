#!/usr/bin/env python
"""
CineFlix - Django's command-line utility for administrative tasks.
Phase 1: Django setup - this is the entry point for every management command
(runserver, migrate, createsuperuser, etc.)
"""
import os  # Step 1: Import os to read/set environment variables
import sys  # Step 2: Import sys to forward command-line arguments to Django


def main():
    """Run administrative tasks."""
    # Step 3: Tell Django which settings module to use (config/settings.py)
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
    try:
        # Step 4: Import Django's command executor
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        # Step 5: Give a friendly error if Django is not installed
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    # Step 6: Hand over control to Django with the CLI arguments
    execute_from_command_line(sys.argv)


# Step 7: Only run main() when executed directly (not imported)
if __name__ == '__main__':
    main()
