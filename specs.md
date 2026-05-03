# FlowVoice.ai — Product & Technical Specification

## 1. Product Overview

**FlowVoice.ai** is a real-time translation platform for live events, meetings, churches, conferences, training sessions, camps, and organizations.

The main goal is to allow an event speaker to talk in one language while attendees can read, and eventually listen to, the translated content in their own language from their phones without installing an app.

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
- Optimized for churches, conferences, camps, training sessions, and educational events.
- Scalable pricing based on usage, minutes, and organization needs.

---

## 3. Target Users

### 3.1 Organization Admin

The organization admin is responsible for configuring and managing the organization's live translation settings.

For the MVP, the admin does not need to create individual events. Each organization has a permanent public URL and QR code that attendees use to join.

The admin can:

- Manage the organization.
- Configure the organization's source language.
- Configure only the source language used for transcription.
- Generate and access the organization's public QR code.
- Share the QR code with attendees.
- Open the organization's broadcast dashboard.
- Start, pause, and end translation sessions.
- View usage statistics.
- Access transcripts after each session.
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
- International events.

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
- how many attendees have joined the session through the QR code, and which target languages they are using.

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

Attendees should not be required to create an account.

---

## 4. Main Product Flow

### 4.1 Organization Admin Flow

1. Organization admin signs in.
2. Organization admin creates or configures the organization.
3. Admin sets the organization's public title so attendees can confirm they are joining the correct live session.
4. Admin selects the default source language used for transcription.
5. System generates one permanent organization QR code.
6. Admin shares or prints the QR code for attendees.
7. Admin opens the organization's broadcast dashboard.
8. Admin selects the microphone or audio source that will capture the speaker's voice.
9. Admin checks the audio signal and confirms that the speaker can be captured correctly.
10. Admin starts a new live translation session.
11. The speaker talks near the selected microphone or through the selected audio input.
12. Speech is transcribed and translated in real time.
13. Admin monitors transcription status, audio quality, attendee count, and attendee language usage.
14. Attendees see the organization's public title and receive translated subtitles in real time through the same organization link.
15. Admin pauses, resumes, or ends the session when needed.
16. Admin reviews transcripts, summaries, usage, and billing for the completed session.

### 4.2 Attendee Flow

1. Attendee scans the organization QR code.
2. Attendee opens the organization's public translation page in the browser.
3. Attendee sees the organization's public title to confirm they are joining the correct live session.
4. Attendee selects a target language.
5. If a session is live, the attendee receives real-time translated subtitles.
6. If no session is live, the attendee sees a waiting screen.
7. Attendee may switch language at any time.
8. Attendee leaves the session when the live translation ends.

### 4.3 Audio Capture Flow

1. The authenticated organization admin opens the organization's broadcast dashboard.
2. The admin selects the microphone or audio input used to capture the speaker's voice.
3. The admin checks the audio signal before starting the session.
4. The admin starts a new live session.
5. The speaker's voice is captured through the admin-selected input.
6. Captured speech is transcribed and translated.
7. The admin monitors transcription status and audio quality.
8. The admin pauses, resumes, or ends the session when needed.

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

Possible headline:

> Real-time AI translation for live events.

Possible subheadline:

> Let every attendee follow your event in their own language using only a QR code.

### 5.2 Authentication

Authentication should be passwordless and support only magic link login for the MVP.

The user enters their email address and receives a secure sign-in link. No password or social login is required.

For the MVP, magic link authentication keeps onboarding simple and reduces authentication complexity.

### 5.3 Organization Dashboard

The organization dashboard should include:

- Organization settings.
- Permanent organization QR code.
- Permanent organization URL used by both attendees and admins.
- Role-based experience: anonymous visitors see the attendee view, while authenticated admins see the broadcast controls.
- Current session title, description, and language configuration.
- Microphone/audio input selector used to capture the speaker's voice.
- Audio level indicator to verify that the selected microphone is receiving sound.
- Current live session status: idle, live, paused, completed.
- Minutes used.
- Current plan.
- Billing status.
- Quick access to previous session transcripts.

### 5.4 Organization Configuration

For the MVP, each organization has a single persistent public URL and QR code.

The organization configuration should include:

- Organization name.
- Public link and QR code settings.

Each session defines its own:

- Public title.
- Description or welcome message.
- Source language.
- Target languages.
- Translation mode:
  - Subtitles only.

After configuring the organization, the system generates:

- Permanent organization URL, used by both attendees and the admin broadcast dashboard.
- Permanent organization QR code pointing to the same organization URL.
- Attendee access page served from the same organization URL.

### 5.5 Live Broadcast Controls inside the Organization Dashboard

The permanent organization URL is used by both attendees and admins. Anonymous visitors see the attendee view, while authenticated organization admins see the organization dashboard with live broadcast controls.

The organization dashboard should include the live broadcast controls:

- Start translation button.
- Pause translation button.
- Resume translation button.
- End session button.
- Audio input selector to choose the microphone or audio source that captures the speaker's voice.
- Audio level indicator.
- Connection status.
- Original transcription feed.
- Translation status.
- Number of connected attendees.
- Active attendee languages.
- Error and warning messages.

### 5.6 Attendee View

The attendee view should be extremely simple and mobile-first.

It should include:

- Organization public title.
- Language selector.
- Real-time translated subtitles.
- Font size controls.
- Dark/light mode.
- Connection status.
- Optional translated audio player in future versions.

No login should be required for attendees in the basic public event flow.

### 5.7 Post-Event Panel

After the event, the organizer should be able to access:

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

For the MVP, the main management unit is the organization. Each organization has one permanent public URL and QR code, and supports one active session at a time.

Core capabilities:

- Create organization.
- Configure organization public title and languages.
- Generate one permanent QR code per organization.
- Start a new live session from the organization dashboard.
- Pause, resume, and end the current session.
- View session history.
- View session analytics.

### 6.2 Real-Time Speech-to-Text

The system should capture speaker audio and convert it into text in near real time.

Important requirements:

- Low latency.
- High accuracy.
- Support for multiple source languages.
- Proper sentence segmentation.
- Handling of pauses and interruptions.
- Support for noisy environments when possible.

### 6.3 Real-Time Translation

The system should translate original transcript segments into selected target languages.

Important requirements:

- Translate once per target language, not once per attendee.
- Preserve meaning and tone.
- Support custom vocabulary and glossaries.
- Optimize for low latency.
- Allow future support for domain-specific translation modes.

### 6.4 Real-Time Subtitle Delivery

Translated text should be delivered to attendees in real time.

Possible technologies:

- WebSockets.
- Server-Sent Events.
- Real-time database subscriptions.

Requirements:

- Low latency.
- Scalable delivery.
- Automatic reconnection.
- Ordered subtitle segments.
- Graceful handling of dropped connections.

---

## 7. MVP Scope

The first MVP should focus on validating the main value proposition with the lowest possible complexity.

### 7.1 MVP Features

Required:

- Landing page.
- User authentication.
- Organization dashboard.
- Organization configuration.
- One permanent QR code per organization.
- Public attendee page per organization.
- Broadcast dashboard per organization.
- Start and end live translation sessions.
- Capture speaker audio.
- Real-time speech-to-text.
- Translate into one or more target languages.
- Attendee mobile web view.
- Real-time translated subtitles.
- Waiting screen when no session is live.
- Store original and translated transcripts by session.
- Basic usage tracking.

---

## 8. Future Roadmap

### 8.1 Version 1 — MVP

- Real-time subtitles.
- One permanent QR code per organization.
- Organization-based broadcast dashboard.
- Live session start/end flow.
- Basic transcript storage by session.
- Basic usage tracking.

### 8.2 Version 2 — Professional Event Tools

- Translated audio.
- Downloadable transcripts.
- AI summaries.
- Protected events.
- Organization registration and management.
- Member invitations.
- Stripe subscriptions.
- Better analytics.

### 8.3 Version 3 — Advanced Platform

- Bidirectional translation.
- Zoom integration.
- Google Meet integration.
- Microsoft Teams integration.
- Native mobile apps.
- Custom glossaries.
- Domain-specific translation modes.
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
   |---- Session Management
   |---- Billing
   |---- Usage Tracking
   |---- Real-Time Processing
   |
Real-Time Processing Service
   |
   |---- Audio Streaming
   |---- Speech-to-Text
   |---- Translation
   |---- Text-to-Speech
   |
Database
   |
Object Storage
   |
Analytics & Logging
```

### 9.2 Suggested MVP Stack

Frontend:

- Next.js.
- React.
- Tailwind CSS.
- Progressive Web App support.

Backend:

- Node.js.
- Express;
- WebSocket server.
- REST API for standard operations.

Database:

- PostgreSQL.
- Prisma ORM.

Authentication:

- Auth.js.

Infrastructure options:

- Dockers

Payments:

- Stripe.

AI providers:

- Speech-to-text provider.
- Translation provider.
- Text-to-speech provider in later stages.

Multiple providers for speech-to-text real-time.

- ElevenLabs Scribe v2 Realtime - \$0.39/price per hour
- Deepgram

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
- **Organization** — the main account unit. Has one permanent public URL and QR code.
- **OrganizationMember** — links users to organizations with a role (`owner`, `admin`).
- **Session** — a live translation session. Defines title, description, source/target languages, status, and usage. An organization supports one active session at a time.
- **TranscriptSegment** — a speech-to-text segment captured during a session.
- **TranslationSegment** — a translated version of a transcript segment for a specific target language.
- **Attendee** — an anonymous attendee who joined a session. Identified across reconnections via `anonymous_session_id` (a browser-generated token).
- **UsageRecord** — tracks resource consumption (minutes, characters, storage) per session and organization.

---

## 12. API Structure

### 12.1 Auth

```text
POST /auth/login
POST /auth/logout
GET /auth/me
```

### 12.2 Organizations

```text
GET /organizations
POST /organizations
GET /organizations/:id
PATCH /organizations/:id
DELETE /organizations/:id
```

### 12.3 Organization QR Code

```text
GET /organizations/:id/qr
GET /organizations/:publicSlug
```

### 12.4 Sessions

```text
POST /organizations/:id/sessions/start
POST /organizations/:id/sessions/:sessionId/pause
POST /organizations/:id/sessions/:sessionId/resume
POST /organizations/:id/sessions/:sessionId/end
GET /organizations/:id/sessions
GET /organizations/:id/sessions/current
```

### 12.5 Transcripts

```text
GET /sessions/:sessionId/transcript
GET /sessions/:sessionId/translations/:language
GET /sessions/:sessionId/download?format=txt
GET /sessions/:sessionId/download?format=pdf
GET /sessions/:sessionId/download?format=docx
```

### 12.6 Billing

```text
GET /billing/plan
POST /billing/checkout
POST /billing/portal
POST /billing/webhook
```

### 12.7 Organization Members

```text
GET /organizations/:id/members
POST /organizations/:id/members
PATCH /organizations/:id/members/:memberId
DELETE /organizations/:id/members/:memberId
```

### 12.8 Attendees

```text
GET /sessions/:sessionId/attendees
POST /sessions/:sessionId/attendees
PATCH /sessions/:sessionId/attendees/:attendeeId
DELETE /sessions/:sessionId/attendees/:attendeeId
```

### 12.9 Transcript Segments

```text
GET /sessions/:sessionId/transcript-segments
POST /sessions/:sessionId/transcript-segments
PATCH /sessions/:sessionId/transcript-segments/:segmentId
DELETE /sessions/:sessionId/transcript-segments/:segmentId
```

### 12.10 Translation Segments

```text
GET /sessions/:sessionId/translation-segments
POST /sessions/:sessionId/translation-segments
PATCH /sessions/:sessionId/translation-segments/:segmentId
DELETE /sessions/:sessionId/translation-segments/:segmentId
```

### 12.11 Usage Records

```text
GET /organizations/:id/usage-records
GET /sessions/:sessionId/usage-records
POST /sessions/:sessionId/usage-records
PATCH /sessions/:sessionId/usage-records/:usageRecordId
DELETE /sessions/:sessionId/usage-records/:usageRecordId
```

---

## 13. Real-Time Events

The application should use real-time events for broadcaster and attendee communication.

### 13.1 Client to Server

```text
broadcast:start
broadcast:pause
broadcast:resume
broadcast:end
audio:chunk
attendee:join
attendee:leave
attendee:language_change
```

### 13.2 Server to Client

```text
session:started
session:paused
session:resumed
session:ended
transcript:segment
translation:segment
translation:error
audio:status
attendee:count_updated
connection:warning
```

---

## 14. Pricing Model

FlowVoice.ai could combine subscriptions with usage-based pricing.

### 14.1 Free Trial

- 30 limited minutes.
- One event.

### 14.2 Basic Plan

- Monthly subscription.
- 300 limited minutes of translation.
- Small events.
- Subtitles only.

### 14.3 Pro Plan

- 600 limited minutes of translation.
- Medium events.

### 14.4 Event Pass

One-time payment for occasional events.

Possible use cases:

- One church service.
- One conference.
- One training session.
- One camp meeting.

---

## 15. Key Metrics

Product metrics:

- Sessions created.
- Sessions completed.
- Average session duration.
- Attendees per session.
- Languages per session.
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
- Gross margin per session.
- Churn rate.
- Usage by plan.

---

## 16. Technical Challenges

### 16.1 Latency

The system should aim for low end-to-end latency.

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

Speech-to-text, translation, and text-to-speech can become expensive.

Cost optimization principles:

- Translate once per language, not once per attendee.
- Store reusable transcript segments.
- Limit inactive sessions.
- Apply plan-based usage limits.
- Monitor provider costs per event.

### 16.4 Scalability

The architecture should support:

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

> FlowVoice.ai helps churches and event organizers translate live talks into multiple languages using real-time AI subtitles and a simple QR code.

---

## 19. Open Questions

Product questions:

- Should the first version focus only on churches and Christian events?
- Should attendees be anonymous by default?
- Should translated audio be part of the first paid version or delayed?
- Should events be priced by duration, attendees, or both?
- What is the maximum acceptable latency for the target audience?

Technical questions:

- Which speech-to-text provider offers the best balance of cost, quality, and latency?
- Should the real-time pipeline be handled entirely by the backend or partly by the client?
- Should subtitles be delivered through WebSockets or Server-Sent Events?
- How should we store partial and final transcript segments?
- How should glossary terms be injected into the translation pipeline?

Business questions:

- Is the best entry product a monthly subscription or one-time event pass?
- What is the minimum price per event that keeps margins healthy?
- Which niche has the fastest path to first paying customers?
- Should the product offer a free trial with minutes or a demo-only environment?

---

## 20. Recommended First Build

The recommended first build should be:

```text
Organization admin creates/configures organization
→ System generates one permanent organization QR code
→ Admin opens the organization's broadcast dashboard
→ Admin starts a live session
→ Attendees scan the same organization QR code
→ Attendees select their preferred language
→ Speaker talks in source language
→ System transcribes speech in real time
→ System translates into selected target languages
→ Attendees read translated subtitles on mobile browser
→ Transcript is saved under the completed session
→ Admin can review usage and transcript after the session
```

The first version should avoid individual event creation, native apps, translated audio, and integrations. The fastest path is a web-based MVP focused on organization-based real-time translated subtitles.

