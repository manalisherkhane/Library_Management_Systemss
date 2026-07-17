# Travel Planner — Full Stack Project

A full-stack trip-planning app: create, view, edit, and delete trips (destination, dates, budget, notes). Built with **Spring Boot** (REST API + database) and **Angular** (standalone components).

## Tech Stack
- **Backend:** Java 17, Spring Boot 3.2, Spring Data JPA, H2 (dev) / PostgreSQL (prod-ready)
- **Frontend:** Angular 17 (standalone components), Reactive Forms, RxJS

## Project Structure
```
travel-planner/
├── backend/     # Spring Boot REST API
└── frontend/    # Angular UI
```

## Prerequisites
- Java 17+ and Maven (or use the included `mvnw` wrapper)
- Node.js 18+ and npm
- Angular CLI: `npm install -g @angular/cli`

## Setup & Run — Backend
```bash
cd backend
mvn spring-boot:run
```
- API runs at `http://localhost:8080`
- H2 console (dev DB browser): `http://localhost:8080/h2-console`
  (JDBC URL: `jdbc:h2:mem:travelplanner`, user: `sa`, no password)
- Sample trips are seeded automatically from `data.sql`.

## Setup & Run — Frontend
```bash
cd frontend
npm install
ng serve
```
- App runs at `http://localhost:4200`

## API Endpoints
| Method | Endpoint              | Description           |
|--------|-----------------------|------------------------|
| GET    | `/api/trips`           | List all trips (optional `?destination=` filter) |
| GET    | `/api/trips/{id}`      | Get one trip           |
| POST   | `/api/trips`           | Create a trip          |
| PUT    | `/api/trips/{id}`      | Update a trip           |
| DELETE | `/api/trips/{id}`      | Delete a trip           |

## Switching to PostgreSQL
See the commented-out block in `backend/src/main/resources/application.properties`. Create the DB (`createdb travelplanner`), uncomment those lines, comment out the H2 lines, and restart.

## Deployment Notes
- Backend: package with `mvn clean package`, run the resulting jar (`java -jar target/backend-1.0.0.jar`), or containerize with Docker.
- Frontend: `ng build` produces static files in `dist/frontend` that can be served by any static host (Nginx, Netlify, etc.) — update `TripService.baseUrl` to point at your deployed API URL first.

## Author
_Your name here_
