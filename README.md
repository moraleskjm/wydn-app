# WYDN — What You Doing Now?

A social hangout app to post spontaneous plans and connect with people nearby.

<img width="1288" height="715" alt="image" src="https://github.com/user-attachments/assets/0b85f79a-aa08-4c60-865c-c6c6fe60a8d3" />


## Project Structure
```
WYDN/
├── wydn/          # Spring Boot backend
│   └── src/
└── wydn-frontend/ # React frontend
    └── src/
```

## Features
- Post hangouts with location, time, and max attendees
- Browse live events without an account
- Send pull-up requests to join hangouts
- Accept or decline requests as a host

## Tech Stack
**Frontend:** React, Vite, React Router, Axios  
**Backend:** Spring Boot, Spring Security, JWT Auth  
**Database:** PostgreSQL

## Getting Started

### Backend
1. Clone the repo
2. Create `application.properties` from `application.properties.example` in `wydn/src/main/resources/`
3. Run the Spring Boot app

### Frontend
```bash
cd wydn-frontend
npm install
npm run dev
```

## Roadmap
- Event photo uploads
- Event detail page
- User profiles
- Location-based filtering
