# CineFlix - Online Movie Ticket Booking Platform

CineFlix is a BookMyShow-style movie ticket booking web application built with Django and a pure HTML + Bootstrap frontend. Every page is fully connected into one booking flow.

## User Flow (all pages connected)

```
index.html (explore home)
   └─> movies.html?genre=&q=            (browse/search movies)
         └─> movie_details.html?movie=<id>
               └─> showtimes.html?movie=<id>        (pick date + show time)
                     └─> seat_selection.html?movie=<id>&show=<key>   (seat lock)
                           └─> checkout.html        (order summary)
                                 └─> payment.html   (simulated gateway)
                                       └─> booking_confirmation.html?ref=<CF-XXXXXX>  (e-ticket + QR)
my_bookings.html -> booking_confirmation.html (history)
login.html / register.html / profile.html     (Phase 3 auth, guards my_bookings)
theatres.html                                  (theatres by city)
```

State (selected city, movie, show, seats, bookings, login) is shared between pages via URL query parameters and localStorage (`main.js` is the shared data layer). Swap `CF_MOVIES`/`CF_THEATRES`/booking calls in `main.js` for the Django REST APIs to go live.

## Folder Structure

- `frontend/templates/`: pure HTML pages (BookMyShow-style UI, purpose comments on every section).
- `frontend/static/css/`: theme (`style.css`), navbar, and per-page styles.
- `frontend/static/js/`: `main.js` (shared data + helpers) and one script per page.
- `backend/`: Django project (accounts, movies, theatres, bookings, payments).

## Development Phases

| Phase | Scope | Key files |
|-------|-------|-----------|
| 1 | Django setup, MySQL connection | `backend/config/settings.py` (MySQL block included), `backend/manage.py` |
| 2 | HTML + Bootstrap frontend | All `frontend/templates/*.html` + `static/css/` |
| 3 | User registration and login | `backend/accounts/`, `login.html`, `register.html`, `profile.html`, `validation.js` |
| 4 | Movie management | `backend/movies/`, `index.html`, `movies.html`, `movie_details.html`, `movie_search.js` |
| 5 | City and theatre management | `backend/theatres/`, `theatres.html`, `location.js` |
| 6 | Screens, seats and show timings | `backend/theatres/models.py` (Screen/Seat/Show), `showtimes.html`, `showtimes.js` |
| 7 | Seat selection and locking | `BookedSeat` model, `seat_selection.html`, `seat_selection.js` |
| 8 | Booking and checkout | `Booking` model, `checkout.html`, `my_bookings.html`, `booking.js` |
| 9 | Payment integration | `backend/payments/`, `payment.html`, `payment.js` |
| 10 | E-ticket and QR code | `booking_confirmation.html`, `booking.js` |
| 11 | Admin and theatre partner dashboards | Django admin (`/admin/`), extend `accounts`/`theatres` |
| 12 | Testing and deployment | `requirements.txt`, `config/wsgi.py` |

## Setup Instructions

1. **Virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate   # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **MySQL (Phase 1):** create a database `cineflix_db`, switch the `DATABASES`
   block in `backend/config/settings.py` to the included MySQL version and run
   `pip install mysqlclient`.

3. **Migrate and run:**
   ```bash
   cd backend
   python manage.py migrate
   python manage.py runserver
   ```
   Open http://127.0.0.1:8000/ - the pages are served by Django with
   `/static/` mapped to `frontend/static/`.

> Note: pages use absolute `/static/...` asset paths, so open them through the
> Django dev server (or any server that maps `/static/`), not by double-clicking
> the HTML files.
