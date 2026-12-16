# 🎬 CineFlix – Online Movie Ticket Booking Platform


---

## 🚀 Project Overview

**CineFlix** is an online movie ticket booking platform designed to make movie discovery and ticket reservations simple and convenient.It helps users to book movie tickets without visiting to theaters

Users can explore movies, discover nearby theatres, check showtimes, select seats, and book movie tickets through an intuitive web interface.

The platform combines a responsive frontend with a Django backend to provide a seamless movie-booking experience.

## 🌐 Live Application

**Live Website:** https://cineflix-wzus.onrender.com/

**GitHub Repository:** https://github.com/techimran31/CINEFLIX

## ✨ Key Features

- 🎥 **Movie Discovery** – Explore available and recommended movies.
- 🔍 **Movie Search** – Search for movies easily.
- 📍 **Location Selection** – Find movie theatres based on location.
- 🏢 **Theatre Discovery** – Explore nearby theatres.
- 🕒 **Showtime Selection** – Browse available movie showtimes.
- 💺 **Seat Selection** – Choose preferred seats.
- 🎟️ **Ticket Booking** – Book movie tickets online.
- 💳 **Payment Module** – Integrated booking payment workflow.
- 👤 **User Authentication** – Login and registration functionality.
- 📋 **My Bookings** – Access booking information.
- 🤖 **Chatbot** – Interactive assistance.
- 📱 **Responsive UI** – Designed for different screen sizes.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| UI Framework | Bootstrap 5 |
| Backend | Python, Django |
| Database | Django-supported database |
| Icons | Font Awesome |
| Deployment | Render |
| Web Server | Gunicorn |
| Static Files | WhiteNoise |

## 📂 Project Structure

```text
CINEFLIX/
│
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   │
│   └── manage.py
│
├── frontend/
│   ├── templates/
│   │   └── index.html
│   │
│   └── static/
│       ├── css/
│       │   ├── style.css
│       │   ├── navbar.css
│       │   ├── home.css
│       │   ├── movies.css
│       │   ├── booking.css
│       │   ├── auth.css
│       │   └── responsive.css
│       │
│       ├── js/
│       │   ├── main.js
│       │   ├── movie_search.js
│       │   ├── booking.js
│       │   ├── payment.js
│       │   ├── location.js
│       │   └── chatbot.js
│       │
│       └── imgs/
│           ├── logo.png
│           └── movies/
│
├── requirements.txt
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/techimran31/CINEFLIX.git
```

### 2. Navigate to Project Directory

```bash
cd CINEFLIX
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate Virtual Environment

**Windows:**

```bash
.venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Apply Database Migrations

```bash
python backend/manage.py migrate
```

### 7. Collect Static Files

```bash
python backend/manage.py collectstatic --noinput
```

### 8. Run Development Server

```bash
python backend/manage.py runserver
```

Open your browser:

```text
http://127.0.0.1:8000/
```

## 🚀 Deployment

CineFlix is deployed using **Render**.

- Hosting Platform: Render
- Backend Server: Gunicorn
- Static File Management: WhiteNoise
- Application Framework: Django

**Production URL:** https://cineflix-wzus.onrender.com/

## 🎯 Project Objectives

- Build a user-friendly online movie ticket booking platform.
- Develop a Django-based backend application.
- Integrate frontend and backend technologies.
- Implement movie discovery and booking workflows.
- Create a responsive and interactive user interface.
- Deploy a full-stack web application to a cloud platform.

## 🔮 Future Enhancements

- Real-time movie and theatre availability.
- Secure payment gateway integration.
- QR-code-based digital tickets.
- Email and SMS booking notifications.
- Personalized movie recommendations.
- Advanced booking analytics.
- Improved user dashboard.

## 👨‍💻 Developer

**Shaik Imran**

GitHub: https://github.com/techimran31

---



