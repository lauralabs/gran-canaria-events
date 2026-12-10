# Project Requirements

**Version:** 0.1  
**Date:** 2026-12-01

## Objective

Centralize free and affordable activities in Gran Canaria through automated data collection from external sources, making it easier to discover activities and register within the established deadlines.

## MVP Scope

A public web application for browsing activities, with a single initial source: the Santa Brígida events portal.

## Functional Requirements

| ID    | Requirement                                                    |
| ----- | -------------------------------------------------------------- |
| FR-01 | Automatically collect activities from the configured source.   |
| FR-02 | Normalize, validate and store collected data.                  |
| FR-03 | Update existing records without creating duplicates.           |
| FR-04 | Display activities for the current week.                       |
| FR-05 | Display activities for the current month.                      |
| FR-06 | Allow navigation between weeks and months.                     |
| FR-07 | Display open registrations regardless of the event date.       |
| FR-08 | Display upcoming registration openings.                        |
| FR-09 | Display detailed information about each activity.              |
| FR-10 | Provide official source and registration links when available. |
| FR-11 | Filter activities by price.                                    |
| FR-12 | Execute the data collection process periodically.              |
| FR-13 | Display the date of the last successful update.                |

## Non-functional Requirements

| ID     | Requirement                                                     |
| ------ | --------------------------------------------------------------- |
| NFR-01 | Responsive and accessible user interface.                       |
| NFR-02 | Browsing independent of external source availability.           |
| NFR-03 | Validation of external data before persistence.                 |
| NFR-04 | Idempotent data collection.                                     |
| NFR-05 | Preservation of existing data when extraction fails.            |
| NFR-06 | Extensible architecture and reusable extractors.                |
| NFR-07 | Protection of credentials and secrets.                          |
| NFR-08 | Logging of executions and errors.                               |
| NFR-09 | Date and time management using the `Atlantic/Canary` time zone. |
| NFR-10 | Compliance with source access and data reuse terms.             |
| NFR-11 | Automated testing of critical processes.                        |

## Business Rules

- Distinguish between an activity's availability period and its
  concrete attendance sessions..
- Support activities with an availability period but without
  identified sessions during data processing.
- Classify an activity as free only when explicitly confirmed.
- Do not interpret open registration as a guarantee of available places.
- Keep unconfirmed information marked as unknown.
- Preserve references to the original source.
- Record the first detection and subsequent checks.
- Do not infer continuous attendance from a multi-day availability
  period.
- Only publish activities when at least one valid attendance
  session has been identified.

### Registration Statuses

- Upcoming.
- Open.
- Closed.
- Sold out.
- Free access (no registration required).
- Unknown.

## Out of MVP Scope

- Authentication and user accounts.
- Automated notifications.
- User preferences and favorites.
- Administration dashboard.
- Manual activity entry.
- Social media extraction.
- AI or OCR-based processing.
- Interactive map.
- Additional data sources.

## Acceptance Criteria

- [ ] Extraction and storage of real activities.
- [ ] Record updates without duplicates.
- [ ] Weekly and monthly activity views.
- [ ] Open and upcoming registration views when sufficient information is available.
- [ ] Activity details, filters and official links.
- [ ] Preservation of existing data during temporary failures.
- [ ] Automated periodic data collection.
- [ ] Successful execution of critical tests.
- [ ] Functional public deployment.
