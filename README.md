# Futuristic Full-Stack Portfolio (React + Spring Boot + PostgreSQL)

A production-structured portfolio with a modern UI, admin dashboard, JWT auth, email integration, and Swagger API documentation.

## Features

- Responsive one-page portfolio + secure admin page
- React + Vite frontend with Tailwind, Framer Motion, dark/light mode, lazy loading
- Spring Boot backend with layered architecture (Controller/Service/Repository)
- PostgreSQL persistence
- JWT-based admin authentication
- CRUD APIs for skills, projects, experience, education
- Contact endpoint that sends email to admin
- OTP/login alert email (demo flow)
- Swagger at `/swagger-ui.html`
- Docker and Docker Compose support

## Structure

```text
frontend/
  src/components
  src/pages
  src/services
  src/hooks
backend/
  src/main/java/com/portfolio
    config/
    controller/
    service/
    repository/
    entity/
    security/
```

## Local Setup

### 1) Backend

```bash
cd backend
mvn spring-boot:run
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3) Docker (full stack)

```bash
docker compose up --build
```

## Default Admin

- Email: `admin@portfolio.dev`
- Password: `ChangeMe123!`

Change immediately in seeded data or DB.

## API Reference

Once backend is running:
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

### Main Endpoints

- `POST /api/auth/login`
- `POST /api/contact`
- `GET/POST/PUT/DELETE /api/projects`
- `GET/POST/PUT/DELETE /api/skills`
- `GET/POST/PUT/DELETE /api/experiences`
- `GET/POST/PUT/DELETE /api/educations`

## Notes

- Image upload is represented by `imageUrl` and is ready to integrate with S3/Cloudinary.
- For production, add refresh tokens, OTP verification persistence, rate limiting, and CSRF strategy for cookie auth mode.
