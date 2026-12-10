# Development Backlog

**Version:** 0.1  
**Date:** 2026-12-01

## Phase 1 — Project Initialization

**Objective:** Establish a consistent development environment.

- [x] Define the project name.
- [x] Verify the development environment.
- [x] Initialize the Next.js project.
- [x] Configure Git and GitHub.
- [x] Configure TypeScript.
- [x] Configure ESLint and Prettier.
- [x] Configure Node.js version requirements.
- [x] Configure development conventions.
- [x] Remove default Next.js content.
- [x] Prepare the initial project structure.
- [x] Verify the development environment.
- [x] Incorporate initial technical documentation.
- [x] Complete the initial setup pull request.

## Phase 2 — Data Model and Persistence

**Objective:** Establish the application's persistence layer.
**Status:** Completed
**Completion date:** 2026-12-03

- [x] Analyze the initial source data.
- [x] Identify entities and relationships.
- [x] Define required and optional attributes.
- [x] Define registration statuses.
- [x] Define event session representation.
- [x] Document the data model.
- [x] Configure PostgreSQL.
- [x] Install and configure Prisma.
- [x] Define the database schema.
- [x] Create the initial migration.
- [x] Configure database access.
- [x] Verify database connectivity.

## Phase 3 — First Functional Increment

**Objective:** Collect, store and display real activities from Santa Brígida.

- [ ] Define the common extractor contract.
- [ ] Implement The Events Calendar extractor.
- [ ] Implement source-specific validation.
- [ ] Implement data normalization.
- [ ] Implement common model validation with Zod.
- [ ] Implement event repositories.
- [ ] Implement event services.
- [ ] Implement the ingestion pipeline.
- [ ] Implement duplicate prevention and record updates.
- [ ] Implement execution logging and error handling.
- [ ] Create the independent ingestion script.
- [ ] Configure Vitest.
- [ ] Test critical ingestion processes.
- [ ] Display the first real activities.

## Phase 4 — MVP Completion

**Objective:** Deliver a functional public application.

- [ ] Implement weekly activity views.
- [ ] Implement monthly activity views.
- [ ] Implement date navigation.
- [ ] Implement open registration views.
- [ ] Implement upcoming registration views.
- [ ] Implement event detail pages.
- [ ] Implement price filtering.
- [ ] Display official and registration links.
- [ ] Display the last successful update.
- [ ] Configure automated ingestion.
- [ ] Configure continuous integration.
- [ ] Implement responsive design.
- [ ] Review accessibility.
- [ ] Optimize performance.
- [ ] Configure SEO.
- [ ] Complete functional and integration tests.
- [ ] Verify MVP acceptance criteria.
- [ ] Deploy the application.

## Post-MVP Backlog

- [ ] Integrate TuReservaOnline.
- [ ] Integrate additional municipal sources.
- [ ] Improve registration information extraction.
- [ ] Implement cross-source deduplication.
- [ ] Introduce user accounts.
- [ ] Introduce user preferences and favorites.
- [ ] Implement automated notifications.
- [ ] Evaluate interactive map functionality.

## Development Workflow

1. Select a backlog task.
2. Create a dedicated feature branch.
3. Implement the functionality incrementally.
4. Run relevant quality checks and tests.
5. Update technical documentation when necessary.
6. Create a pull request.
7. Review and merge into `main`.

## Definition of Done

A development task is considered complete when:

- Its functional requirements are satisfied.
- TypeScript checks pass.
- ESLint checks pass.
- Formatting checks pass.
- Relevant automated tests pass.
- Documentation is updated when necessary.
- No credentials or secrets are committed.
- Changes are reviewed and merged.

The backlog will be updated throughout development.
