# System Architecture

**Version:** 0.1  
**Date:** 2026-12-01

## General Architecture

A layered modular monolith with a single repository, a centralized database and two independent execution entry points:

- Next.js web application.
- Independent data collection process executed through Node.js.

## Technology Stack

| Technology           | Responsibility                                          |
| -------------------- | ------------------------------------------------------- |
| Next.js (App Router) | Full-stack framework.                                   |
| React                | User interface.                                         |
| TypeScript           | Programming language.                                   |
| Node.js              | Server-side runtime.                                    |
| PostgreSQL           | Relational database.                                    |
| Prisma               | ORM and database migrations.                            |
| Zod                  | Data validation.                                        |
| Cheerio              | HTML parsing.                                           |
| tsx                  | TypeScript script execution.                            |
| Vitest               | Automated testing.                                      |
| CSS Modules          | Styling.                                                |
| GitHub Actions       | Continuous integration and initial scheduling solution. |
| pnpm                 | Dependency management.                                  |
| ESLint               | Static code analysis.                                   |
| Prettier             | Code formatting.                                        |
| Git and GitHub       | Version control and repository hosting.                 |

## Layers and Components

| Component       | Responsibility                                                                                                       |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| Presentation    | React interfaces and components.                                                                                     |
| Web entry point | Server Components, Route Handlers and Server Actions as needed.                                                      |
| Services        | Business logic.                                                                                                      |
| Repositories    | Data access and persistence.                                                                                         |
| Extractors      | External data retrieval.                                                                                             |
| Normalizers     | Transformation into a common data model, distinguishing event availability periods from concrete attendance sessions |
| Validators      | Data validation.                                                                                                     |
| Pipeline        | Coordination of the data collection process.                                                                         |
| Scheduler       | Periodic pipeline execution.                                                                                         |

## Data Ingestion Flow

```mermaid
flowchart TD
    A[External Source] --> B[Extraction]
    B --> C[Source Data Validation]
    C --> D[Normalization]
    D --> E[Common Model Validation]
    E --> F[Insert or Update]
    F --> G[(PostgreSQL)]
```

## Data Retrieval Flow

```mermaid
flowchart TD
    A[User] --> B[Next.js]
    B --> C[Service]
    C --> D[Repository]
    D --> E[(PostgreSQL)]
```

The web application will not make direct requests to municipal sources during user navigation.

## Extraction Strategy

- Use the Strategy and Adapter design patterns.
- Group sources according to compatible technologies and data formats.
- Reuse extractors through independent source configurations.
- Share processing, validation and persistence utilities.
- Integrate sources incrementally.
- Isolate failures from individual sources.

The first implementation will use The Events Calendar REST API from the Santa Brígida events portal.

Sources and their specific characteristics will be documented in `sources.md`.

## Proposed Project Structure

```text
gran-canaria-events/
├── app/
│   ├── events/
│   ├── ui/
│   ├── layout.tsx
│   └── page.tsx
├── src/
│   ├── events/
│   ├── ingestion/
│   │   ├── extractors/
│   │   ├── sources/
│   │   ├── normalizers/
│   │   ├── validators/
│   │   └── pipeline.ts
│   └── database/
├── scripts/
│   └── ingest.ts
├── prisma/
├── tests/
├── docs/
├── .github/
│   └── workflows/
├── public/
├── README.md
└── package.json
```

Directories will be created as needed throughout development.

## Planned Commands

| Command          | Purpose                                    |
| ---------------- | ------------------------------------------ |
| `pnpm dev`       | Start the development server.              |
| `pnpm build`     | Create a production build.                 |
| `pnpm start`     | Start the production server.               |
| `pnpm ingest`    | Execute the independent ingestion process. |
| `pnpm test`      | Run automated tests.                       |
| `pnpm lint`      | Run static code analysis.                  |
| `pnpm typecheck` | Run TypeScript type checking.              |

## Development Principles

- Separation of Concerns (SoC).
- Single Responsibility Principle (SRP).
- Don't Repeat Yourself (DRY).
- Keep It Simple (KISS).
- You Aren't Gonna Need It (YAGNI).
- Strict TypeScript configuration.
- Idempotency and fault tolerance.
- Protection of server-side code and secrets.
- Incremental development.
- Automated testing and continuous integration.

## Pending Decisions

- Data model.
- Common extractor contract.
- Data collection frequency.
- Validation of GitHub Actions as the scheduling solution.
- Hosting and database providers.
- Interpretation of registration information.
- Deduplication across different sources.
