# FlowVoice.ai — Data Model

```mermaid
erDiagram
    User {
        string id PK
        string name
        string email
        datetime created_at
        datetime updated_at
    }

    Organization {
        string id PK
        string name
        string owner_id FK
        string public_slug
        string qr_code_url
        string default_source_language
        json default_target_languages
        string plan
        string billing_customer_id
        datetime created_at
        datetime updated_at
    }

    OrganizationMember {
        string id PK
        string organization_id FK
        string user_id FK
        string role
        datetime created_at
    }

    Event {
        string id PK
        string organization_id FK
        string title
        string description
        string source_language
        json target_languages
        datetime started_at
        datetime ended_at
        string status
        int minutes_used
        string created_by FK
        datetime created_at
        datetime updated_at
    }

    TranscriptSegment {
        string id PK
        string event_id FK
        string source_language
        string original_text
        datetime start_timestamp
        datetime end_timestamp
        float confidence_score
        datetime created_at
    }

    TranslationSegment {
        string id PK
        string transcript_segment_id FK
        string target_language
        string translated_text
        datetime created_at
    }

    Attendee {
        string id PK
        string event_id FK
        string selected_language
        datetime joined_at
        datetime left_at
        string user_agent
        string anonymous_event_id
    }

    UsageRecord {
        string id PK
        string organization_id FK
        string event_id FK
        string usage_type
        float quantity
        string unit
        string provider
        float estimated_cost
        datetime created_at
    }

    User ||--o{ OrganizationMember : "belongs to"
    Organization ||--o{ OrganizationMember : "has"
    Organization ||--o{ Event : "has"
    Organization ||--o{ UsageRecord : "tracks"
    Event ||--o{ TranscriptSegment : "contains"
    Event ||--o{ Attendee : "has"
    Event ||--o{ UsageRecord : "generates"
    TranscriptSegment ||--o{ TranslationSegment : "translated into"
```

## Statuses

**Event:**
- `idle` — created but not yet started.
- `live` — currently broadcasting.
- `paused` — temporarily stopped.
- `completed` — finished.

## Constraints

- One active event per organization. Database must enforce a unique active event with a partial unique index:

```sql
CREATE UNIQUE INDEX one_live_event_per_organization
ON events (organization_id)
WHERE status = 'live';
```

## Usage Types

**UsageRecord.usage_type:**
- `speech_to_text_minutes`
- `translation_characters`
- `text_to_speech_characters`
- `storage_mb`

## Roles

**OrganizationMember.role:**
- `owner`
- `admin`
