# FlowVoice.ai — Product & Technical Specification

## 1. Product Overview

**FlowVoice.ai** is a real-time translation platform for live events, meetings, churches, conferences, training events, camps, and organizations.

The main goal is to allow a speaker in a live event to talk in one language while attendees can read, and eventually listen to, the translated content in their own language from their phones without installing an app.

Example:

A speaker talks in Spanish. Attendees scan a QR code, select English, French, Arabic, or another language, and receive real-time translated subtitles on their mobile devices.

In future versions, attendees may also listen to AI-generated translated audio.

---

## 2. Core Value Proposition

FlowVoice.ai helps organizations make their live events accessible to multilingual audiences through simple, browser-based, AI-powered real-time translation.

Key principles:

- No app installation required for attendees.
- Simple QR-based access.
- Real-time subtitles first.
- Organization-based workflow for the MVP.
- Optimized for churches, conferences, camps, training events, and educational events.
- Scalable pricing based on usage, minutes, and organization needs.

---

## 3. Target Users

### 3.1 Organization Admin

The organization admin is responsible for configuring and managing the organization's live translation settings.

For the MVP, the admin does not need to create individual events. Each organization has a permanent public URL and QR code that attendees use to join.

The admin can:

- Manage the organization.
- Configure organization language defaults (default source language and default target language set).
- Generate and access the organization's public QR code.
- Share the QR code with attendees.
- Open the organization's broadcast dashboard.
- Start, pause, and end translation events.
- View usage statistics.
- Access transcripts after each event.
- Manage billing and subscription plans.

Potential organizers include:

- Churches.
- Christian camps.
- Conference organizers.
- Training centers.
- Educational institutions.
- NGOs.
- Companies.
- Retreat centers.
- International event teams.

### 3.2 Speaker Audio Capture

For the MVP, there is no separate speaker or broadcaster role.

The authenticated organization admin is responsible for opening the broadcast dashboard and providing the microphone or audio input where the speaker's voice will be captured.

The admin can:

- Open the organization's broadcast dashboard.
- Select an audio input device.
- Start and stop the live audio stream.
- Capture the speaker's intervention through the selected microphone.
- See the original live transcription.
- Monitor connection and audio quality.
- See how many attendees have joined the event through the QR code, and which target languages they are using.

### 3.3 Attendee

The attendee is the person consuming the translation.

The attendee can:

- Scan a QR code.
- Join from a mobile browser.
- Select a preferred language.
- Read translated subtitles in real time.
- Change language during the event.
- Adjust text size.
- Enable dark mode or light mode.

Attendees must not be required to create an account.

---

## 4. Main Product Flow

### 4.1 Organization Admin Flow

1. Organization admin signs in.
2. Organization admin creates or configures the organization.
3. Admin sets the active event public title (required) so attendees can confirm they are joining the correct live event.
4. Admin configures organization language defaults used to prefill new events.
5. System generates one permanent organization QR code.
6. Admin shares or prints the QR code for attendees.
7. Admin opens the organization's broadcast dashboard.
8. Admin selects the microphone or audio source that will capture the speaker's voice.
9. Admin checks the audio signal and confirms that the speaker can be captured correctly.
10. Admin starts a new live translation event and can keep defaults or override source/target languages for that event.
11. The speaker talks near the selected microphone or through the selected audio input.
12. Speech is transcribed and translated in real time.
13. Admin monitors transcription status, audio quality, attendee count, and attendee language usage.
14. Attendees see the active event public title and receive translated subtitles in real time through the same organization link.
15. Admin pauses, resumes, or ends the event when needed.
16. Admin reviews transcripts, summaries, usage, and billing for the completed event.

### 4.2 Attendee Flow

1. Attendee scans the organization QR code.
2. Attendee opens the organization's public translation page in the browser.
3. Attendee sees the active event public title to confirm they are joining the correct live event.
4. Attendee selects a target language from the active event's enabled target languages.
5. If an event is live, the attendee receives real-time translated subtitles.
6. If no event is live, the attendee sees a waiting screen.
7. Attendee may switch language at any time.
8. Attendee leaves the event when the live translation ends.

### 4.3 Audio Capture Flow

1. The authenticated organization admin opens the organization's broadcast dashboard.
2. The admin selects the microphone or audio input used to capture the speaker's voice.
3. The admin checks the audio signal before starting the event.
4. The admin starts a new live event.
5. The speaker's voice is captured through the admin-selected input.
6. Captured speech is transcribed and translated.
7. The admin monitors transcription status and audio quality.
8. The admin pauses, resumes, or ends the event when needed.

---

## 5. Application Modules

### 5.1 Public Landing Page

Purpose: explain the product and convert visitors into users.

Recommended sections:

- Hero section.
- Product value proposition.
- Live translation explanation.
- Use cases.
- Churches and faith-based events.
- Conferences and business events.
- Education and training.
- Camps and retreats.
- Demo or product preview.
- Pricing.
- FAQ.
- Call to action.

Suggested headline:

> Real-time AI translation for live events.

Suggested subheadline:

> Let every attendee follow your event in their own language using only a QR code.

### 5.2 Authentication

Authentication must be passwordless and support only magic link login for the MVP.

The user enters their email address and receives a secure sign-in link. No password or social login is required.

For the MVP, magic link authentication keeps onboarding simple and reduces authentication complexity.

Implementation note:

- Use Auth.js Email Provider with the standard Auth.js route handler.
- Do not implement custom login/logout/me endpoints.
- Auth state retrieval must use the Auth.js auth session API and server-side auth helpers.

### 5.3 Organization Dashboard

The organization dashboard must include:

- Organization settings.
- Permanent organization QR code.
- Permanent organization URL used by both attendees and admins.
- Role-based experience: anonymous visitors see the attendee view, while authenticated admins see the broadcast controls.
- Current event title (required), description, and language configuration (prefilled from organization defaults, editable per event).
- Microphone/audio input selector used to capture the speaker's voice.
- Audio level indicator to verify that the selected microphone is receiving sound.
- Current live event status: idle, live, paused, completed.
- Minutes used.
- Current plan.
- Billing status.
- Quick access to previous event transcripts.

### 5.4 Organization Configuration

For the MVP, each organization has a single persistent public URL and QR code.

The organization configuration must include:

- Organization name.
- Public link and QR code settings.
- Default source language for new events.
- Default target language set for new events.

Each event defines its own effective:

- Public title (required).
- Description or welcome message.
- Source language.
- Target languages.

Event rule:

- New events start with organization language defaults.
- Admin may override source and target languages when starting an event.
- Running event languages are the authoritative languages used by translation and attendee selection.

After configuring the organization, the system generates:

- Permanent organization URL, used by both attendees and the admin broadcast dashboard.
- Permanent organization QR code pointing to the same organization URL.
- Attendee access page served from the same organization URL.

### 5.5 Live Broadcast Controls inside the Organization Dashboard

The permanent organization URL is used by both attendees and admins. Anonymous visitors see the attendee view, while authenticated organization admins see the organization dashboard with live broadcast controls.

The organization dashboard must include the live broadcast controls:

- Start translation button.
- Pause translation button.
- Resume translation button.
- End event button.
- Audio input selector to choose the microphone or audio source that captures the speaker's voice.
- Audio level indicator.
- Connection status.
- Original transcription feed.
- Translation status.
- Number of connected attendees.
- Active attendee languages.
- Error and warning messages.

### 5.6 Attendee View

The attendee view must be extremely simple and mobile-first.

It must include:

- Organization public title.
- Language selector.
- Real-time translated subtitles.
- Font size controls.
- Dark/light mode.
- Connection status.
- Optional translated audio player in future versions.

No login is required for attendees in the basic public event flow.

### 5.7 Post-Event Panel

After the event, the organizer must be able to access:

- Original transcript.
- Download options:
  - TXT.
  - PDF.
  - DOCX.
  - CSV or JSON for technical users.
- Usage statistics:
  - Minutes used.
  - Languages used.
  - Number of attendees.
  - Average connection time.
  - Estimated cost.

---

## 6. Core Features

### 6.1 Organization Management

For the MVP, the main management unit is the organization. Each organization has one permanent public URL and QR code, and supports one active event at a time.

Core capabilities:

- Create organization.
- Configure organization identity and language defaults for new events.
- Generate one permanent QR code per organization.
- Start a new live event from the organization dashboard.
- Pause, resume, and end the current event.
- View event history.
- View event analytics.

### 6.2 Real-Time Speech-to-Text

The system must capture speaker audio and convert it into text in near real time.

Important requirements:

- Low latency.
- High accuracy.
- Support for multiple source languages.
- Proper sentence segmentation.
- Handling of pauses and interruptions.
- Support for noisy environments when possible.

### 6.3 Real-Time Translation

The system must translate original transcript segments into selected target languages.

Important requirements:

- Translate once per target language, not once per attendee.
- Preserve meaning and tone.
- Support custom vocabulary and glossaries.
- Optimize for low latency.

### 6.4 Real-Time Subtitle Delivery

Translated text must be delivered to attendees in real time.

MVP transport standard:

- Dedicated WebSocket server for real-time subtitle delivery.
- Redis pub/sub as the internal message bus between API routes and the WebSocket service.

This transport choice is fixed for the MVP to keep implementation and operations consistent.

Requirements:

- Low latency.
- Scalable delivery.
- Automatic reconnection.
- Ordered subtitle segments.
- Graceful handling of dropped connections.

---

## 7. MVP Scope

The first MVP must focus on validating the main value proposition with the lowest possible complexity.

### 7.1 MVP Features

Required:

- Landing page.
- User authentication.
- Organization dashboard.
- Organization configuration.
- One permanent QR code per organization.
- Public attendee page per organization.
- Broadcast dashboard per organization.
- Start and end live translation events.
- Capture speaker audio.
- Real-time speech-to-text.
- Translate into one or more target languages.
- Attendee mobile web view.
- Real-time translated subtitles.
- Waiting screen when no event is live.
- Store original and translated transcripts by event.
- Basic usage tracking.

---

## 8. Future Roadmap

### 8.1 Version 1 — MVP

- Real-time subtitles.
- One permanent QR code per organization.
- Organization-based broadcast dashboard.
- Live event start/end flow.
- Basic transcript storage by event.
- Basic usage tracking.

### 8.2 Version 2 — Professional Event Platform

- Translated audio.
- Downloadable transcripts.
- AI summaries.
- Protected events.
- Organization registration and management.
- Member invitations.
- Stripe subscriptions.
- Better analytics.
- Bidirectional translation.
- Zoom integration.
- Google Meet integration.
- Microsoft Teams integration.
- Native mobile apps.
- Custom glossaries.
- White-label support.
- Enterprise plans.

---

## 9. Technical Architecture

### 9.1 High-Level Architecture

```text
Frontend Web App
   |
   | HTTPS / WebSocket
   |
Backend API
   |
   |---- Authentication
   |---- Event Management
   |---- Billing
   |---- Usage Tracking
   |---- Real-Time Processing
   |
Real-Time Processing Service
   |
   |---- Audio Streaming
   |---- Speech-to-Text
   |---- Translation
   |---- Future translated audio (non-MVP)
   |
Database
   |
Object Storage
   |
Analytics & Logging
```

### 9.2 Suggested MVP Stack

Frontend:

- Vite — build tool and dev server.
- React — UI framework.
- Tailwind CSS — styling.
- Deployed as static assets (no server-side rendering).

Backend:

- Node.js + Express.js — REST API server, handles authentication, events, billing, and usage tracking.
- Dedicated Node.js WebSocket server — real-time event messaging (separate service).
- Redis — pub/sub channel between the API and the WebSocket server.
- Prisma ORM — database access layer.
- Auth.js — authentication middleware (magic link).

Database:

- PostgreSQL.

Infrastructure:

- Docker + Docker Compose — seven services: `frontend` (Vite), `api` (Express), `ws` (WebSocket), `nginx` (reverse proxy), `db` (PostgreSQL), `redis` (cache/pub-sub), `cloudflared` (tunnel).
- nginx (reverse proxy) — routing HTTP to `api`, static files to `frontend`, and WebSocket connections to `ws`.
- Cloudflare Tunnel (`cloudflared`) — exposes the Raspberry Pi to the internet without a static IP or open ports.
- Cloudflare CDN — static asset caching, DDoS protection, and SSL termination.

Deployment target:

- Self-hosted on Raspberry Pi (ARM64). All Docker images use ARM64-compatible base images (`node:20-alpine`, `postgres:16-alpine`, `redis:7-alpine`).

Payments:

- Stripe.

AI Providers — Speech-to-text:

- ElevenLabs Scribe v2 Realtime — $0.39/hr.
- Deepgram — alternative.

AI Providers — Translation:

- DeepL API — recommended for MVP. Free tier includes 500,000 characters/month.
- Google Cloud Translation — alternative.

Potential future use: run translation via ONNX Runtime in Node.js on the Raspberry Pi server itself, eliminating external translation API costs once latency is acceptable.
---

## 10. Real-Time Translation Pipeline

### 10.1 Subtitle Pipeline

```text
Speaker audio
   ↓
Browser audio capture
   ↓
Streaming to backend
   ↓
Speech-to-text
   ↓
Sentence or segment detection
   ↓
Translation per target language
   ↓
WebSocket broadcast to attendees
   ↓
Translated subtitles displayed in browser
```

---

## 11. Data Model

The full data model with entity relationships is defined in [data-model.md](data-model.md) as a Mermaid ER diagram.

### Entities

- **User** — authenticated admin users.
- **Organization** — the main account unit. Has one permanent public URL and QR code, and stores language defaults for new events.
- **OrganizationMember** — links users to organizations with a role (`owner`, `admin`).
- **Event** — a live translation event. Defines title, description, source/target languages, status, and usage. An organization supports one active event at a time.
- **TranscriptSegment** — a speech-to-text segment captured during an event.
- **TranslationSegment** — a translated version of a transcript segment for a specific target language.
- **Attendee** — an anonymous attendee who joined an event. Identified across reconnections via `anonymous_event_id` (a browser-generated token).
- **UsageRecord** — tracks resource consumption (minutes, characters, storage) per event and organization.

---

## 12. API Structure

Route convention for MVP:

- Admin/authenticated endpoints use `/api/admin/...`.
- Public/attendee endpoints use `/api/public/...`.
- Auth.js endpoints use `/api/auth/...` as a framework-managed exception to the admin/public route split.
- Use snake_case for all path params and payload fields.
- `:organization_id` is used only in admin routes.
- `:public_slug` is used only in public routes.

### 12.1 Auth

```text
Auth.js-managed endpoints (standard flow):
GET/POST /api/auth/signin
GET/POST /api/auth/signout
GET /api/auth/session
GET/POST /api/auth/callback/email
GET /api/auth/verify-request
```

### 12.2 Admin Organizations

```text
GET /api/admin/organizations
POST /api/admin/organizations
GET /api/admin/organizations/:organization_id
PATCH /api/admin/organizations/:organization_id
DELETE /api/admin/organizations/:organization_id
```

### 12.3 Public Organization Access

```text
GET /api/public/organizations/:public_slug
GET /api/public/organizations/:public_slug/current-event
```

### 12.4 Admin Events

```text
POST /api/admin/organizations/:organization_id/events/start
POST /api/admin/organizations/:organization_id/events/:event_id/pause
POST /api/admin/organizations/:organization_id/events/:event_id/resume
POST /api/admin/organizations/:organization_id/events/:event_id/end
GET /api/admin/organizations/:organization_id/events
GET /api/admin/organizations/:organization_id/events/current
```

### 12.5 Admin Transcripts

```text
GET /api/admin/events/:event_id/transcript
GET /api/admin/events/:event_id/translations/:language
GET /api/admin/events/:event_id/download?format=txt
GET /api/admin/events/:event_id/download?format=pdf
GET /api/admin/events/:event_id/download?format=docx
GET /api/admin/events/:event_id/download?format=csv
GET /api/admin/events/:event_id/download?format=json
```

### 12.6 Billing

```text
GET /api/admin/billing/plan
POST /api/admin/billing/checkout
POST /api/admin/billing/portal
POST /api/admin/billing/webhook
```

### 12.7 Admin Organization Members

```text
GET /api/admin/organizations/:organization_id/members
POST /api/admin/organizations/:organization_id/members
PATCH /api/admin/organizations/:organization_id/members/:member_id
DELETE /api/admin/organizations/:organization_id/members/:member_id
```

### 12.8 Public Attendees

```text
POST /api/public/events/:event_id/attendees
PATCH /api/public/events/:event_id/attendees/:attendee_id/language
DELETE /api/public/events/:event_id/attendees/:attendee_id
```

### 12.9 Admin Transcript Segments

```text
GET /api/admin/events/:event_id/transcript-segments
POST /api/admin/events/:event_id/transcript-segments
PATCH /api/admin/events/:event_id/transcript-segments/:segment_id
DELETE /api/admin/events/:event_id/transcript-segments/:segment_id
```

### 12.10 Admin Translation Segments

```text
GET /api/admin/events/:event_id/translation-segments
POST /api/admin/events/:event_id/translation-segments
PATCH /api/admin/events/:event_id/translation-segments/:segment_id
DELETE /api/admin/events/:event_id/translation-segments/:segment_id
```

### 12.11 Admin Usage Records

```text
GET /api/admin/organizations/:organization_id/usage-records
GET /api/admin/events/:event_id/usage-records
POST /api/admin/events/:event_id/usage-records
PATCH /api/admin/events/:event_id/usage-records/:usage_record_id
DELETE /api/admin/events/:event_id/usage-records/:usage_record_id
```

---

## 13. Real-Time Event Messaging

The application must use real-time event messaging for broadcaster and attendee communication.

Message naming convention for MVP:

- Admin-originated messages use `admin:*` namespace.
- Public attendee messages use `public:*` namespace.
- Server broadcasts use `event:*`, `transcript:*`, `translation:*`, `audio:*`, and `connection:*`.
- Use snake_case for payload fields.
- Core payload identifiers:
   - `organization_id`
   - `event_id`
   - `attendee_id`
   - `public_slug`
   - `target_language`
   - `source_language`

### 13.1 Client to Server

```text
admin:broadcast:start
admin:broadcast:pause
admin:broadcast:resume
admin:broadcast:end
admin:audio:chunk
public:attendee:join
public:attendee:leave
public:attendee:language_change
```

### 13.2 Server to Client

```text
event:started
event:paused
event:resumed
event:ended
transcript:segment
translation:segment
translation:error
audio:status
attendee:count_updated
connection:warning
```

### 13.3 Message Payload Contract

All messages include at minimum:

```text
message_id
timestamp
organization_id
```

Scope rule:

- Event-scoped messages must include `event_id`.
- Organization-scoped messages may omit `event_id` when no active event exists.

Additional required fields by message type:

- `public:attendee:join`:
   - `organization_id`
   - `event_id`
   - `attendee_id`
   - `anonymous_event_id`
   - `target_language`
   - `public_slug`
- `public:attendee:language_change`:
   - `organization_id`
   - `event_id`
   - `attendee_id`
   - `target_language`
- `transcript:segment`:
   - `organization_id`
   - `event_id`
   - `segment_id`
   - `text`
   - `source_language`
   - `sequence`
- `translation:segment`:
   - `organization_id`
   - `event_id`
   - `segment_id`
   - `target_language`
   - `translated_text`
   - `sequence`

---

## 14. Pricing Model

FlowVoice.ai should combine subscriptions with usage-based pricing.

### 14.1 Free Trial

- 30 included translation minutes.
- One live event.

### 14.2 Basic Plan

- Monthly subscription.
- Up to 300 included translation minutes per month.
- Small events.
- Subtitles only.

### 14.3 Pro Plan

- Up to 600 included translation minutes per month.
- Medium events.

### 14.4 Event Pass

One-time payment for occasional live events.

Possible use cases:

- One church service.
- One conference.
- One training event.
- One camp meeting.

---

## 15. Key Metrics

Product metrics:

- Events created.
- Events completed.
- Average event duration.
- Attendees per event.
- Languages per event.
- Trial-to-paid conversion.
- Monthly active organizations.

Technical metrics:

- Speech-to-text latency.
- Translation latency.
- End-to-end subtitle latency.
- Error rate.
- WebSocket disconnections.
- Average audio quality score.

Business metrics:

- Revenue per organization.
- Cost per translated minute.
- Gross margin per event.
- Churn rate.
- Usage by plan.

---

## 16. Technical Challenges

### 16.1 Latency

The system must target low end-to-end latency.

Ideal subtitle latency:

- Excellent: 1–2 seconds.
- Acceptable: 3–5 seconds.
- Poor: more than 7 seconds.

### 16.2 Audio Quality

Translation quality depends heavily on audio quality.

Recommendations:

- Use a dedicated microphone.
- Use a direct feed from the sound mixer when possible.
- Avoid relying on laptop microphones in large rooms.
- Show audio quality warnings to the broadcaster.

### 16.3 AI Costs

Speech-to-text and translation can become expensive.

Cost optimization principles:

- Translate once per language, not once per attendee.
- Store reusable transcript segments.
- Limit inactive events.
- Apply plan-based usage limits.
- Monitor provider costs per live event.

### 16.4 Scalability

The architecture must support:

- Small events with 10 attendees.
- Medium events with 100–500 attendees.
- Larger events with thousands of attendees in the future.

Important principle:

> Translation processing scales by language, while subtitle delivery scales by attendee count.

---

## 17. Security & Privacy

Requirements:

- Secure authentication.
- Organization-level access control.
- Private event links when required.
- Optional event access code.
- Encrypted communication over HTTPS/WSS.
- Secure storage of transcripts.
- Ability to delete event data.
- Clear privacy policy.
- Compliance with applicable data protection laws.

Potential privacy options:

- Do not store transcripts.
- Auto-delete transcripts after a period.
- Allow organizers to manually delete event data.
- Mark sensitive events as private.

---

## 18. Initial Niche Positioning

The initial recommended niche is:

> Churches, Christian camps, conferences, and retreat centers with multilingual attendees.

Reasons:

- Clear real-world use case.
- Strong need for accessibility.
- Existing network opportunities.
- Differentiation through faith-based vocabulary.
- Events often happen live and in person.
- QR-based access is easy for non-technical attendees.

Possible positioning statement:

> FlowVoice.ai helps churches and organization teams run multilingual live events with real-time AI subtitles and a simple QR code.

---

## 19. Open Questions

Product questions:

- Should the first version focus only on churches and Christian events?
- Should attendees be anonymous by default?
- Should translated audio be part of the first paid version or delayed?
- Should live events be priced by duration, attendees, or both?
- What is the maximum acceptable latency for the target audience?

Technical questions:

- Which speech-to-text provider offers the best balance of cost, quality, and latency?
- Should the real-time pipeline be handled entirely by the backend or partly by the client?
- How should we store partial and final transcript segments?
- How should glossary terms be injected into the translation pipeline?

Business questions:

- Is the best entry product a monthly subscription or a one-time event pass?
- What is the minimum price per live event that keeps margins healthy?
- Which niche has the fastest path to first paying customers?
- Should the product offer a free trial with minutes or a demo-only environment?

---

## 20. Recommended First Build

The recommended first build is:

```text
Organization admin creates/configures organization
→ System generates one permanent organization QR code
→ Admin opens the organization's broadcast dashboard
→ Admin starts a live event
→ Attendees scan the same organization QR code
→ Attendees select their preferred language
→ Speaker talks in source language
→ System transcribes speech in real time
→ System translates into selected target languages
→ Attendees read translated subtitles on mobile browser
→ Transcript is saved under the completed event
→ Admin can review usage and transcript after the event
```

The first version must avoid complex event setup flows, native apps, translated audio, and integrations. The fastest path is a web-based MVP focused on organization-based real-time translated subtitles.

