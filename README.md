# WYDN — What You Doing Now?

A social hangout app to post spontaneous plans and connect with people nearby.

<img width="1288" height="715" alt="image" src="https://github.com/user-attachments/assets/0b85f79a-aa08-4c60-865c-c6c6fe60a8d3" />
<img width="1154" height="526" alt="image" src="https://github.com/user-attachments/assets/b7c8bf05-74f2-402a-bbeb-147e8cbacf71" />
<img width="1317" height="727" alt="image" src="https://github.com/user-attachments/assets/85824d74-4748-4884-8035-79181af3dfff" />
<img width="1182" height="694" alt="image" src="https://github.com/user-attachments/assets/9ad5edc3-8cc0-4755-814a-8eb632c03d94" />
<img width="1262" height="675" alt="image" src="https://github.com/user-attachments/assets/034d6a1f-5000-4e31-a885-1efa4f991e77" />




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
- Frontend tweaks 
