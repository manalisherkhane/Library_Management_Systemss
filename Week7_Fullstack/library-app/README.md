# Book Library — Fullstack Integration (Angular + Spring Boot)

A full-stack application demonstrating Angular ↔ Spring Boot integration with JWT authentication,
built for the Week 7 FullStack Integration assignment.

## Stack
- **Backend**: Spring Boot 3.3 (Java 17), Spring Security, Spring Data JPA, H2 database, JWT (jjwt)
- **Frontend**: Angular 18 (standalone components), Reactive Forms, HttpClient with interceptor

## Features
- User registration and login (JWT-based auth)
- Protected book CRUD (create, read, update, delete)
- Route guarding on the frontend + token-based auth on the backend
- CORS configured for local dev (Angular on :4200, Spring Boot on :8080)

## Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+ and npm
- Angular CLI: `npm install -g @angular/cli`

## Setup & Run — Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs at `http://localhost:8080`. H2 console (optional) at `http://localhost:8080/h2-console`
— JDBC URL `jdbc:h2:file:./data/librarydb`, user `sa`, no password.

## Setup & Run — Frontend
```bash
cd frontend
npm install
ng serve
```
Frontend runs at `http://localhost:4200`.

## Testing the Full Workflow
1. Start the backend, then the frontend.
2. Visit `http://localhost:4200` → redirected to `/login`.
3. Click **Register**, create an account (password ≥ 6 chars).
4. You're redirected to `/books` — you're now authenticated and holding a JWT.
5. Click **+ Add Book**, fill the form, save — confirm it appears in the list.
6. Edit and delete a book to confirm the full CRUD loop.
7. Click **Logout**, confirm you're redirected to `/login` and `/books` is no longer accessible directly.

## API Endpoints
| Method | Endpoint             | Auth required | Description         |
|--------|-----------------------|:---:|----------------------|
| POST   | `/api/auth/register`  | No  | Create account, returns JWT |
| POST   | `/api/auth/login`     | No  | Login, returns JWT |
| GET    | `/api/books`           | Yes | List all books |
| GET    | `/api/books/{id}`      | Yes | Get one book |
| POST   | `/api/books`           | Yes | Create book |
| PUT    | `/api/books/{id}`      | Yes | Update book |
| DELETE | `/api/books/{id}`      | Yes | Delete book |

Send the JWT as `Authorization: Bearer <token>` on protected routes.

## Project Structure
```
library-app/
├── backend/    Spring Boot API (Maven)
└── frontend/   Angular SPA
```

## Notes
- H2 is used for zero-setup local persistence; swap to PostgreSQL/MySQL by changing
  `application.properties` and adding the relevant driver dependency for production use.
- The JWT secret in `application.properties` is a placeholder — replace it with an
  environment-variable-sourced secret before any real deployment.
