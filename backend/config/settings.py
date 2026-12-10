"""
CineFlix project settings.
Phase 1: Django setup + MySQL connection configuration.

Step-by-step:
1. BASE_DIR points to the backend/ folder.
2. SECURITY settings (secret key, debug, allowed hosts).
3. INSTALLED_APPS registers Django core apps, DRF and our five project apps.
4. MIDDLEWARE defines the request/response processing pipeline.
5. TEMPLATES tells Django where the frontend HTML templates live.
6. DATABASES - switch the ENGINE line to MySQL when connecting to MySQL
   (see the commented block at the bottom of the file).
7. STATIC files configuration points at frontend/static.
"""
import os
from pathlib import Path

# Step 1: Base directory = folder that contains manage.py (backend/)
BASE_DIR = Path(__file__).resolve().parent.parent

# Step 2: Security settings - read from environment variables in production
SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY',
    'django-insecure-cineflix-secret-key-change-in-production')

DEBUG = os.environ.get('DJANGO_DEBUG', 'True') == 'True'

ALLOWED_HOSTS = os.environ.get('DJANGO_ALLOWED_HOSTS', 'localhost,127.0.0.1').split(',')

# Render sends requests via a proxy - trust its X-Forwarded headers so
# HTTPS detection and redirects work correctly
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')

# Step 3: Applications - Django built-ins + REST framework + project apps
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',   # Django REST framework (APIs for the frontend)
    'accounts',         # Phase 3: user registration and login
    'movies',           # Phase 4: movie management
    'theatres',         # Phase 5+6: cities, theatres, screens, shows
    'bookings',         # Phase 7+8: seat locking, booking, checkout
    'payments',         # Phase 9: payment integration
]

# Step 4: Middleware pipeline - runs on every request/response cycle
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # serves static files in production
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# Step 5: URL configuration root and template locations
ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        # HTML pages live in the frontend/templates folder
        'DIRS': [BASE_DIR.parent / 'frontend' / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

# Step 5b: WSGI entry point for the development server
WSGI_APPLICATION = 'config.wsgi.application'

# Step 6: Database - default SQLite for quick start
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# On Render, a DATABASE_URL env var points at the Render Postgres database.
# SQLite is used locally (and on Render only if no DATABASE_URL is set -
# note the filesystem is ephemeral, so prefer Postgres).
if os.environ.get('DATABASE_URL'):
    import dj_database_url
    DATABASES['default'] = dj_database_url.config(conn_max_age=600, ssl_require=True)

# --- Phase 1: MySQL connection -------------------------------------------------
# To switch to MySQL, replace the DATABASES block above with:
#
# DATABASES = {
#     'default': {
#         'ENGINE': 'django.db.backends.mysql',
#         'NAME': 'cineflix_db',            # database name (create it first)
#         'USER': 'root',                   # MySQL username
#         'PASSWORD': 'your-password',      # MySQL password
#         'HOST': '127.0.0.1',              # MySQL server host
#         'PORT': '3306',                   # default MySQL port
#     }
# }
# and install the MySQL driver:  pip install mysqlclient
# Then run: python manage.py migrate
# -------------------------------------------------------------------------------

# Step 7: Password validators used on registration (Phase 3)
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# Step 8: Locale and timezone settings
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# Step 9: Static files (CSS / JS / images) served from frontend/static
STATIC_URL = '/static/'
STATICFILES_DIRS = [
    BASE_DIR.parent / 'frontend' / 'static',
]
STATIC_ROOT = BASE_DIR / 'staticfiles'

# WhiteNoise: serve collected static files efficiently from the app process
STORAGES = {
    'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
    'staticfiles': {'BACKEND': 'whitenoise.storage.CompressedManifestStaticFilesStorage'},
}

# Step 10: Default primary key type for new models
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

CSRF_TRUSTED_ORIGINS = os.environ.get('CSRF_TRUSTED_ORIGINS', '').split(',') if os.environ.get('CSRF_TRUSTED_ORIGINS') else []
