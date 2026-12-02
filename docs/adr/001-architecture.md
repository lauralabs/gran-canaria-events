# ADR-001 — Architecture and Technology Stack

**Date:** 2026-12-01  
**Status:** Accepted

## Context

The application requires a web interface, data persistence, integration with multiple external sources and periodic data collection.

## Considered Alternatives

| Alternative           | Considerations                                                  |
| --------------------- | --------------------------------------------------------------- |
| Next.js + Node.js     | Single technology ecosystem and lower initial complexity.       |
| Next.js + NestJS      | Dedicated backend framework requiring additional configuration. |
| Next.js + Spring Boot | Robust backend framework, but two technology ecosystems.        |
| Next.js + FastAPI     | Suitable for data processing, but introduces Python.            |
| Microservices         | Increased infrastructure and deployment complexity.             |

## Decision

Use a modular monolith based on Next.js, TypeScript and Node.js, with PostgreSQL and Prisma.

Keep the data collection process independent of the web server and use the Strategy and Adapter design patterns to support reusable source integrations.

GitHub Actions will be the initial scheduling option, pending validation.

## Rationale

- Leverage existing technical knowledge.
- Develop deeper backend development skills.
- Share code between the web application and the ingestion process.
- Reduce infrastructure complexity.
- Facilitate incremental integration of data sources.

## Consequences and Limitations

- A single repository and technology ecosystem.
- Explicit separation of responsibilities.
- The need to maintain a layered architecture.
- Dependence on the availability and structure of external sources.
- Potential delays in scheduled executions.
- The need to manage concurrent executions.

This decision will be reviewed if scalability or processing requirements change.
