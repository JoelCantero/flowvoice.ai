# PostgreSQL Database

Database for FlowVoice.ai. ARM64-compatible Alpine image.

## Setup

- User: `flowvoice`
- Database: `flowvoice`
- Password: Set via `POSTGRES_PASSWORD` env var

## Migrations

Schema is managed by Prisma ORM (in `backend/api`):

```bash
cd backend/api
npm run migrate
```

## Access

```bash
docker compose exec db psql -U flowvoice -d flowvoice
```
