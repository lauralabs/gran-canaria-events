# Data Sources

**Version:** 0.1  
**Last research update:** 2026-11-27

## Research Summary

| Metric                                          | Total |
| ----------------------------------------------- | ----: |
| Municipalities assessed                         |    21 |
| Municipalities with potential automated sources |    19 |
| Municipalities requiring manual collection      |     1 |
| Municipalities without an available source      |     1 |
| Sources selected for the MVP                    |     1 |

Potential automation does not imply that an extractor has been implemented or that complete event coverage is guaranteed.

## Source Selection Criteria

- Availability of structured data.
- Frequency of content updates.
- Availability of registration information.
- Reliability and accessibility.
- Extractor reusability.
- Implementation and maintenance complexity.
- Compliance with access and data reuse terms.

## Municipality Source Inventory

| Municipality                | Main source                        | Extraction method             |
| --------------------------- | ---------------------------------- | ----------------------------- |
| Vega de San Mateo           | Municipal news                     | HTML                          |
| Agaete                      | Municipal calendar                 | eCalendar / JSON              |
| Agüimes                     | Municipal agenda                   | EventON AJAX                  |
| Artenara                    | Activities portal                  | RSS / WordPress REST API      |
| Arucas                      | Municipal events                   | HTML / RSS                    |
| Firgas                      | Municipal website and social media | Manual collection             |
| Gáldar                      | Municipal events                   | EventON AJAX                  |
| Ingenio                     | Municipal events                   | WordPress REST API            |
| La Aldea de San Nicolás     | Unavailable                        | Pending                       |
| Las Palmas de Gran Canaria  | Youth and cultural portals         | Calendar API / HTML           |
| Mogán                       | Municipal news and calendar        | HTML / embedded JSON          |
| Moya                        | Municipal activities               | HTML                          |
| San Bartolomé de Tirajana   | TuReservaOnline                    | REST API                      |
| Santa Brígida               | Municipal events portal            | The Events Calendar REST API  |
| Santa Lucía de Tirajana     | Municipal news and agenda          | WordPress REST API / EventON  |
| Santa María de Guía         | TuReservaOnline                    | REST API                      |
| Tejeda                      | Municipal agenda                   | WordPress REST API            |
| Telde                       | Cultural and municipal portals     | WordPress REST API            |
| Teror                       | Municipal agenda and youth portal  | EventON / Calendar API / HTML |
| Valleseco                   | Municipal agenda                   | EventON REST API              |
| Valsequillo de Gran Canaria | Municipal calendar                 | iCalendar (ICS)               |

## MVP Source

### Santa Brígida

| Property              | Value                            |
| --------------------- | -------------------------------- |
| Source                | Santa Brígida Events Portal      |
| Website               | https://eventos.santabrigida.es/ |
| Technology            | WordPress / The Events Calendar  |
| Format                | JSON                             |
| HTTP method           | GET                              |
| Pagination            | Available                        |
| Research status       | Completed                        |
| Implementation status | In progress                      |

### API Endpoint

`https://eventos.santabrigida.es/wp-json/tribe/events/v1/events`

### Available Information

- External event identifier.
- Title and description.
- Publication and modification dates.
- Event availability start and end dates.
- Venue and organizer.
- Price information.
- Event URL.
- Image information.

### Known Limitations

- Registration information may be embedded in HTML descriptions.
- Event dates and registration dates must be distinguished.
- Price and registration availability may not always be explicit.
- Ticket availability requires further validation.

### Date and Session Mapping

The Events Calendar API provides `utc_start_date` and
`utc_end_date`.

These fields are normalized into:

- `Event.availabilityStartsAt`
- `Event.availabilityEndsAt`

They represent the source-provided availability period and
must not automatically be interpreted as a concrete session.

For single-day events, a session may be created from the source
date range when the available information supports that
interpretation.

For multi-day events, sessions must be extracted from explicit
schedule information, such as individual dates and times included
in the event description.

The `all_day` field determines the time precision when a session
has been identified.

All timestamps are interpreted as UTC source values and stored
as timestamps. The local timezone used for session interpretation
is `Atlantic/Canary`.

HTML descriptions are preserved for subsequent processing.

## Shared Sources

### TuReservaOnline

A shared event and registration platform covering multiple municipalities.

**Website:** https://www.tureservaonline.es/

| Endpoint                | Purpose                            |
| ----------------------- | ---------------------------------- |
| `/api/active-events`    | Retrieve active events.            |
| `/api/events/{slug}`    | Retrieve event details.            |
| `/api/all-active-towns` | Retrieve available municipalities. |
| `/api/get-sessions`     | Retrieve event sessions.           |

#### Municipal Coverage

- Agaete.
- Agüimes.
- Arucas.
- Gáldar.
- Ingenio.
- Las Palmas de Gran Canaria.
- San Bartolomé de Tirajana.
- Santa Lucía de Tirajana.
- Santa María de Guía.
- Telde.
- Teror.
- Valleseco.

#### Known Limitations

- Coverage may vary between municipalities.
- Detection before registration opens is not guaranteed.
- Availability and capacity information require careful interpretation.
- Access conditions and data reuse terms require validation.
- Source event dates may represent an availability period rather
  than a concrete attendance session.
- Multi-day activities may contain individual session schedules
  embedded in their HTML descriptions.
- Session extraction from descriptions requires additional
  HTML parsing and validation.

## Extractor Families

| Family              | Proposed processing method                  |
| ------------------- | ------------------------------------------- |
| The Events Calendar | HTTP requests and JSON processing.          |
| WordPress REST API  | HTTP requests and JSON processing.          |
| EventON REST API    | HTTP requests and JSON processing.          |
| EventON AJAX        | HTTP requests and response parsing.         |
| TuReservaOnline     | Shared API extractor.                       |
| Calendar API        | JSON processing and HTML detail extraction. |
| RSS                 | XML parsing.                                |
| iCalendar           | ICS parsing.                                |
| Custom HTML         | HTTP requests and Cheerio.                  |
| eCalendar           | HTTP requests and JSON processing.          |

Compatible sources should reuse extractor implementations through source-specific configurations.

## Proposed Integration Order

1. Santa Brígida — MVP.
2. TuReservaOnline.
3. Las Palmas de Gran Canaria and Teror calendar portals.
4. WordPress REST API and EventON sources.
5. Remaining compatible sources.

The integration order may change according to implementation results.

## Deferred Sources

| Municipality            | Reason                                          |
| ----------------------- | ----------------------------------------------- |
| Firgas                  | Requires manual or social media collection.     |
| La Aldea de San Nicolás | No available source identified during research. |

## Source Integration Checklist

- [ ] Verify endpoint accessibility.
- [ ] Review access and data reuse terms.
- [ ] Identify available fields.
- [ ] Validate pagination.
- [ ] Analyze registration information.
- [ ] Implement extraction and normalization.
- [ ] Validate external data.
- [ ] Test updates and duplicate prevention.
- [ ] Test failure handling.
- [ ] Document known limitations.
