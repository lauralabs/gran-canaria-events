# Gran Plan — Gran Canaria Events

A full-stack web application designed to help users discover free and affordable activities in Gran Canaria and find registration opportunities before deadlines are missed.

## Project Status

**Under development — MVP v0.1**

## Overview

Local activities are published across multiple municipal websites and registration platforms, making it difficult to discover relevant events in time.

Gran Plan aims to centralize this information through automated data collection, normalization and storage, providing a unified interface for discovering activities and registration opportunities.

## Planned MVP Features

- Automated event collection.
- Weekly and monthly activity views.
- Open registration listings.
- Upcoming registration listings.
- Event details and official links.
- Price filtering.
- Periodic data updates.
- Responsive and accessible interface.

The initial MVP will integrate the Santa Brígida events portal.

## Technology Stack

| Area            | Technology           |
| --------------- | -------------------- |
| Framework       | Next.js (App Router) |
| Frontend        | React                |
| Language        | TypeScript           |
| Runtime         | Node.js              |
| Database        | PostgreSQL           |
| ORM             | Prisma               |
| Data validation | Zod                  |
| HTML parsing    | Cheerio              |
| Styling         | CSS Modules          |
| Testing         | Vitest               |
| Automation      | GitHub Actions       |
| Package manager | pnpm                 |
| Code quality    | ESLint / Prettier    |

The technology stack will be integrated incrementally throughout development.

## Architecture

The project follows a layered modular monolith architecture with two independent execution entry points:

- Next.js web application.
- Node.js data ingestion process.

Both processes will share business logic, persistence components and a PostgreSQL database.

## Getting Started

### Prerequisites

- Node.js 22.
- pnpm.
- Git.

### Installation

```bash
git clone https://github.com/lauralabs/gran-canaria-events.git
cd gran-canaria-events
pnpm install
```

### Development

```bash
pnpm dev
```

Open http://localhost:3000 in your browser.

## Available Commands

| Command             | Description                   |
| ------------------- | ----------------------------- |
| `pnpm dev`          | Start the development server. |
| `pnpm build`        | Create a production build.    |
| `pnpm start`        | Start the production server.  |
| `pnpm lint`         | Run ESLint checks.            |
| `pnpm typecheck`    | Run TypeScript checks.        |
| `pnpm format`       | Format project files.         |
| `pnpm format:check` | Check project formatting.     |

## Technical Documentation

- [Project Requirements](docs/requirements.md)
- [System Architecture](docs/architecture.md)
- [Data Sources](docs/sources.md)
- [Development Backlog](docs/backlog.md)
- [Architecture Decision Record](docs/adr/001-architecture.md)
- [Data Model](docs/data-model.md)

## Data Sources

Event information is intended to be collected from external municipal websites and registration platforms.

Original sources will be referenced, and integrations will be subject to applicable access and data reuse terms.

## Language

- Application interface: Spanish.
- Source code and technical documentation: English.

## Database setup

Copy `.env.example` to `.env` and configure:

- `DATABASE_URL`: pooled PostgreSQL connection.
- `DIRECT_URL`: direct PostgreSQL connection for migrations.

Generate Prisma Client:

```bash
pnpm exec prisma generate
```

Apply existing migrations:

```bash
pnpm exec prisma migrate deploy
```

Initialize reference data:

```bash
pnpm exec prisma db seed
```

Verify the database connection:

```bash
pnpm exec tsx scripts/check-database.ts
```
