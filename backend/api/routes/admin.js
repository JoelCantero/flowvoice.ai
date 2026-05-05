import { Router } from 'express'
import eventsRouter from './events.js'

const router = Router()

// Mount nested events router
router.use('/organizations/:organization_id/events', eventsRouter)

// TODO: Implement other admin routes
// GET /api/admin/organizations
// POST /api/admin/organizations
// GET /api/admin/organizations/:organization_id
// PATCH /api/admin/organizations/:organization_id
// DELETE /api/admin/organizations/:organization_id

export default router
