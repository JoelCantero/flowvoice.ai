-- Partial unique index: only one live event per organization at a time.
-- Prisma does not support partial unique indexes; managed manually via SQL migration.

CREATE UNIQUE INDEX IF NOT EXISTS one_live_event_per_organization
ON "Event" (organization_id)
WHERE status = 'live';
