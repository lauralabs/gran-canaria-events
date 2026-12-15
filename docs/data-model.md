# Data Model

## 1. Overview

Gran Plan uses a relational data model designed to normalize activities
collected from heterogeneous external sources.

The MVP consists of four main entities:

- Municipality
- Source
- Event
- EventSession

Registration, pricing, organizer and location information are stored
within Event to minimize initial complexity.

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
    SOURCE ||--o{ EVENT : provides
    MUNICIPALITY o|--o{ EVENT : originates
    MUNICIPALITY o|--o{ EVENT : hosts
    EVENT ||--o{ EVENT_SESSION : contains

    MUNICIPALITY {
        int id PK
        string name UK
        string slug UK
    }

    SOURCE {
        int id PK
        string name
        string slug UK
        string baseUrl
        string endpointUrl
        enum extractorType
        boolean isActive
        datetime lastSuccessfulSyncAt
    }

    EVENT {
        int id PK
        int sourceId FK
        int originMunicipalityId FK
        int locationMunicipalityId FK
        string externalId
        string title
        string description
        enum priceType
        enum registrationStatus
        enum status
        boolean isArchived
        datetime firstSeenAt
        datetime lastSeenAt
        datetime availabilityStartsAt
        datetime availabilityEndsAt
    }

    EVENT_SESSION {
        int id PK
        int eventId FK
        datetime startsAt
        datetime endsAt
        enum timePrecision
        string timezone
    }
```

Composite unique constraints:

- Event: (sourceId, externalId)
- EventSession: (eventId, startsAt)

The diagram shows the main attributes. Complete field definitions
are provided below.

## 3. Entity Definitions

### 3.1 Municipality

Reference data containing the 21 municipalities of Gran Canaria.

| Field | Type   | Required | Constraints        |
| ----- | ------ | -------- | ------------------ |
| id    | Int    | Yes      | PK, auto-increment |
| name  | String | Yes      | Unique             |
| slug  | String | Yes      | Unique             |

Municipalities are initialized through database seeding.

### 3.2 Source

Represents an external source and its extraction configuration.

| Field                | Type          | Required | Constraints / Default |
| -------------------- | ------------- | -------- | --------------------- |
| id                   | Int           | Yes      | PK, auto-increment    |
| name                 | String        | Yes      | Non-empty             |
| slug                 | String        | Yes      | Unique                |
| baseUrl              | String        | Yes      | Valid URL             |
| endpointUrl          | String        | No       | Valid URL             |
| extractorType        | ExtractorType | Yes      |                       |
| isActive             | Boolean       | Yes      | true                  |
| lastSuccessfulSyncAt | DateTime      | No       |                       |

Multiple sources may share the same extractor implementation.

### 3.3 Event

Represents a normalized activity from an external source.

#### Identification

| Field      | Type   | Required | Constraints        |
| ---------- | ------ | -------- | ------------------ |
| id         | Int    | Yes      | PK, auto-increment |
| sourceId   | Int    | Yes      | FK to Source       |
| externalId | String | Yes      | Non-empty          |
| sourceUrl  | String | Yes      | Valid URL          |

The combination of sourceId and externalId must be unique.

#### Content

| Field         | Type   | Required |
| ------------- | ------ | -------- |
| title         | String | Yes      |
| description   | String | No       |
| imageUrl      | String | No       |
| organizerName | String | No       |
| requirements  | String | No       |

#### Location

| Field                  | Type   | Required | Constraints        |
| ---------------------- | ------ | -------- | ------------------ |
| originMunicipalityId   | Int    | No       | FK to Municipality |
| locationMunicipalityId | Int    | No       | FK to Municipality |
| venueName              | String | No       |                    |
| address                | String | No       |                    |

The municipality associated with the activity may differ from
the municipality where it takes place.

#### Pricing

| Field      | Type          | Required | Default |
| ---------- | ------------- | -------- | ------- |
| priceType  | PriceType     | Yes      | UNKNOWN |
| priceMin   | Decimal(10,2) | No       |         |
| priceMax   | Decimal(10,2) | No       |         |
| priceNotes | String        | No       |         |

All monetary amounts are expressed in EUR.

#### Registration

| Field                        | Type               | Required | Default |
| ---------------------------- | ------------------ | -------- | ------- |
| registrationRequired         | Boolean            | No       |         |
| registrationStatus           | RegistrationStatus | Yes      | UNKNOWN |
| registrationOpensAt          | DateTime           | No       |         |
| registrationClosesAt         | DateTime           | No       |         |
| registrationOpeningPrecision | TimePrecision      | No       |         |
| registrationClosingPrecision | TimePrecision      | No       |         |
| registrationUrl              | String             | No       |         |
| registrationNotes            | String             | No       |         |

The stored registration status represents the latest known source
information. The effective status is evaluated by the service layer
using registration dates and explicit availability information.

#### Status and Tracking

| Field           | Type        | Required | Default                         |
| --------------- | ----------- | -------- | ------------------------------- |
| status          | EventStatus | Yes      | UNKNOWN                         |
| isArchived      | Boolean     | Yes      | false                           |
| publishedAt     | DateTime    | No       |                                 |
| sourceUpdatedAt | DateTime    | No       |                                 |
| firstSeenAt     | DateTime    | Yes      | now()                           |
| lastSeenAt      | DateTime    | Yes      | now()                           |
| updatedAt       | DateTime    | Yes      | Automatically managed by Prisma |

firstSeenAt is preserved during subsequent ingestion runs.

#### Availability Period

| Field                | Type     | Required | Constraints |
| -------------------- | -------- | -------- | ----------- |
| availabilityStartsAt | DateTime | No       |             |
| availabilityEndsAt   | DateTime | No       |             |

These fields represent the period during which an activity is
available or takes place according to the source information.

They do not necessarily represent a concrete attendance session.
A multi-day activity may have an availability period without
having any identified sessions.

The end date must not precede the start date when both values
are available.

### 3.4 EventSession

Represents a concrete scheduled occurrence or attendance
interval of an activity.

An event may contain zero or multiple sessions. Sessions must
represent identifiable attendance times and must not be inferred
from an availability period alone.

| Field         | Type          | Required | Constraints / Default |
| ------------- | ------------- | -------- | --------------------- |
| id            | Int           | Yes      | PK, auto-increment    |
| eventId       | Int           | Yes      | FK to Event           |
| startsAt      | DateTime      | Yes      |                       |
| endsAt        | DateTime      | No       |                       |
| timePrecision | TimePrecision | Yes      |                       |
| timezone      | String        | Yes      | Atlantic/Canary       |

An event must have at least one valid session before being published
in the application.

An event may be stored in the database without identified sessions
while its schedule information is being processed.

The combination of eventId and startsAt must be unique.

## 4. Enumerations

| Enum               | Values                                                  |
| ------------------ | ------------------------------------------------------- |
| ExtractorType      | THE_EVENTS_CALENDAR                                     |
| PriceType          | FREE, PAID, UNKNOWN                                     |
| RegistrationStatus | UPCOMING, OPEN, CLOSED, SOLD_OUT, NOT_REQUIRED, UNKNOWN |
| EventStatus        | SCHEDULED, CANCELLED, POSTPONED, UNKNOWN                |
| TimePrecision      | DATE_TIME, DATE_ONLY, ALL_DAY                           |

Registration dates only support DATE_TIME and DATE_ONLY precision.

## 5. Data Integrity

### Unique Constraints

- Municipality: name.
- Municipality: slug.
- Source: slug.
- Event: sourceId + externalId.
- EventSession: eventId + startsAt.

### Validation Rules

- Required textual fields must not be empty.
- Monetary amounts must be non-negative.
- Maximum price must not be lower than minimum price.
- FREE events must not have a positive admission price.
- Session end must not precede its start.
- Registration closing must not precede its opening.
- Registration precision must be consistent with its associated date.
- Unknown values must not be replaced with invented information.
- Registration requirements and status must remain consistent.
- Availability end must not precede availability start.
- Event availability periods must not be treated as concrete
  attendance sessions.

Application-level validation is performed using Zod.

Fundamental database-level constraints are enforced through
PostgreSQL constraints and SQL migrations.

### Referential Actions

| Relationship                    | On Delete |
| ------------------------------- | --------- |
| Source - Event                  | RESTRICT  |
| Municipality - Event (origin)   | RESTRICT  |
| Municipality - Event (location) | RESTRICT  |
| Event - EventSession            | CASCADE   |

## 6. Indexes

| Entity       | Indexed Fields         |
| ------------ | ---------------------- |
| Event        | originMunicipalityId   |
| Event        | locationMunicipalityId |
| Event        | registrationOpensAt    |
| Event        | registrationClosesAt   |
| Event        | availabilityStartsAt   |
| Event        | availabilityEndsAt     |
| EventSession | startsAt               |
| EventSession | endsAt                 |

Primary keys and unique constraints already generate indexes
in PostgreSQL.

Additional indexes will be introduced only when justified
by actual query patterns and performance measurements.

## 7. Persistence Rules

### Ingestion

- Identify existing events using sourceId and externalId.
- Insert new events or update existing records.
- Preserve firstSeenAt during updates.
- Update lastSeenAt after successful detection.
- Replace sessions only when the new session data is complete
  and validated.
- Perform event and session updates within a transaction.
- Preserve previously valid data when extraction fails.
- Update lastSuccessfulSyncAt after a successful source ingestion.
- Do not automatically delete or cancel missing events.
- Do not remove previously stored sessions when new session
  information is incomplete or has not been successfully extracted.

### Temporal Data

- Store timestamps using PostgreSQL TIMESTAMPTZ.
- Use Atlantic/Canary for local date interpretation.
- Represent date-only values using local midnight as a technical
  reference, not as a confirmed event time.
- Use time precision to prevent displaying invented schedules.
- Interpret date-only registration boundaries at calendar-day
  precision without claiming an exact opening or closing time.
- Use session intervals to determine calendar visibility.
- Event availability periods and attendance sessions must be
  stored and interpreted separately.
- Availability periods do not imply continuous attendance.
- Sessions must only be created from identifiable schedule
  information.

### Registration

- An announced registration period does not guarantee availability.
- Explicit cancellation, closure or sold-out information must
  be respected.
- Missing registration information must remain unknown.
- Effective registration status is evaluated at query time.

## 8. MVP Limitations

The initial model does not include:

- Cross-source event deduplication.
- Independent organizer or venue entities.
- Event categories.
- Session-specific registration and pricing.
- User accounts, favorites or notifications.
- Geospatial queries.
- Automated interpretation of all unstructured descriptions.

These features may be introduced through future schema migrations
when justified by functional requirements.

## Database implementation

- Database: PostgreSQL hosted on Neon.
- ORM: Prisma 7.10.1.
- Driver: `pg` with `@prisma/adapter-pg`.
- Initial migration includes 17 custom SQL CHECK constraints.
- Prisma Client is generated in `src/database/generated/`.
- The shared database client is located in `src/database/client.ts`.

### Initial data

The seed script initializes:

- All 21 municipalities of Gran Canaria.
- Santa Brígida's event source.

Seeding uses upsert operations to prevent duplicate records.

### Integrity verification

- All 17 CHECK constraints verified in PostgreSQL.
- 12 manual integrity tests passed.
- Composite uniqueness and foreign key behavior verified.
- Seed idempotency verified.
- Database migrations up to date.
- All temporary test records rolled back.

These tests are manual and representative, not exhaustive.
