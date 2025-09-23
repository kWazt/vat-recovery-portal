# VAT Recovery Portal

This repository provides a local full-stack development environment for the VAT Recovery Portal. It uses Next.js for the frontend, an Express API for the backend, and PostgreSQL via Docker.

## Prerequisites

- Docker Desktop (or a Docker Engine with Docker Compose)

## Getting Started

1. Build and start all services:
   ```bash
   docker-compose up --build
   ```
2. Access the stack:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001
   - PostgreSQL: localhost:5432 (user `postgres`, password `postgres`, database `vat_recovery`)

## Services

- **frontend**: Next.js dev server with hot reload (`frontend/`), exposes port 3000. Uses `DATABASE_URL` for consistency and `NEXT_PUBLIC_API_URL` for browser calls to the backend.
- **backend**: Express TypeScript server (`backend/`), exposes port 3001. Reads `PORT` and `DATABASE_URL` for configuration.
- **db**: PostgreSQL 16 with a named volume (`postgres_data`) that persists database data across restarts.

## Development Notes

- Source code changes are hot-reloaded through bind mounts defined in `docker-compose.yml`.
- Installed dependencies are cached inside the containers to avoid overwriting host bind mounts.
- Adjust environment variables in `docker-compose.yml` as needed for local development.
