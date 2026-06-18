# AssetTrack — IT Asset & Software License Compliance Assistant

AssetTrack is an enterprise-grade web application that automates IT asset inventory management and software license compliance validation. It provides a Spring Boot REST API backend with a React (Vite) frontend, backed by PostgreSQL.

## Features

- **Asset & Policy Management** — CRUD for assets and license policies with version history.
- **Inventory Ingestion** — CSV file upload with deduplication and parsed preview.
- **Compliance Validation** — Automated checking of inventory against license policies with confidence scoring.
- **Exception Workflow** — Human-in-the-loop approve / override / reject with SLA tracking.
- **Role-Based Dashboards** — Compliance charts, SLA metrics, and backlog views per role.
- **Notifications** — In-app alerts with unread badges and polling.
- **Export Center** — Filtered CSV/JSON export of compliance data.
- **Audit Log** — Immutable, append-only log of all data modifications.

## Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Frontend   | React 18 · Vite · JavaScript · Tailwind CSS     |
| Backend    | Spring Boot 3.3 · Java 21 · Maven               |
| Database   | PostgreSQL 16                                    |
| Auth       | JWT (jjwt 0.12)                                  |
| Migrations | Flyway                                           |
| Docs       | SpringDoc OpenAPI (Swagger UI)                   |

## Prerequisites

- **Java 21** (e.g. Eclipse Temurin)
- **Maven 3.9+**
- **Node.js 20+** and **npm 10+**
- **Docker** and **Docker Compose** (for local PostgreSQL)

## Getting Started

### 1. Clone and configure

```bash
cp .env.example .env          # edit values as needed
cp backend/.env.example backend/.env
```

### 2. Start the database

```bash
docker compose up -d db
```

PostgreSQL will be available at `localhost:5432`. The healthcheck ensures the container is ready before you proceed.

### 3. Run the backend

```bash
cd backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**. Flyway migrations run automatically on first boot. Swagger UI is available at **http://localhost:8080/swagger-ui.html**.

### 4. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The dev server starts on **http://localhost:5173** and proxies `/api` requests to the backend.

## Demo Accounts

| Username     | Password   | Role               |
| ------------ | ---------- | ------------------ |
| manager      | Passw0rd!  | Asset Manager      |
| compliance   | Passw0rd!  | Compliance Officer |
| itops        | Passw0rd!  | IT Operations      |
| sponsor      | Passw0rd!  | Executive Sponsor  |

## Project Structure

```
AssetTrack/
├── docker-compose.yml          # PostgreSQL service
├── .env.example                # Root env template
├── .gitignore
├── README.md
├── backend/                    # Spring Boot API (Maven)
│   ├── pom.xml
│   ├── .env.example
│   └── src/
│       ├── main/java/com/assettrack/
│       │   ├── AssetTrackApplication.java
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── exception/
│       │   ├── model/
│       │   ├── repository/
│       │   ├── security/
│       │   └── service/
│       └── main/resources/
│           ├── application.yml
│           └── db/migration/
└── frontend/                   # React + Vite SPA
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── components/
        ├── pages/
        ├── services/
        ├── context/
        ├── utils/
        └── index.css
```

## API Versioning

All backend endpoints are prefixed with `/api/v1/`.

## Health Check

```
GET /actuator/health  →  {"status":"UP"}
```

## License

This project is **private and proprietary**. All rights reserved. Unauthorized copying, distribution, or modification is strictly prohibited.
