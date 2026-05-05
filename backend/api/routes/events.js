import { Router } from 'express'
import { randomUUID } from 'crypto'

const router = Router({ mergeParams: true })

// Channel name for real-time event broadcasts
const REDIS_EVENTS_CHANNEL = 'flowvoice:events'

async function publish(redis, type, payload) {
  const message = {
    message_id: randomUUID(),
    timestamp: new Date().toISOString(),
    type,
    ...payload,
  }
  await redis.publish(REDIS_EVENTS_CHANNEL, JSON.stringify(message))
}

// POST /api/admin/organizations/:organization_id/events/start
router.post('/start', async (req, res, next) => {
  try {
    const { prisma, redis } = req.app.locals
    const { organization_id } = req.params
    const { title, description, source_language, target_languages, created_by } = req.body

    if (!title || !source_language || !target_languages) {
      return res.status(400).json({ error: 'title, source_language, target_languages required' })
    }

    const event = await prisma.event.create({
      data: {
        organization_id,
        title,
        description,
        source_language,
        target_languages,
        created_by,
        status: 'live',
        started_at: new Date(),
      },
    })

    await publish(redis, 'event:started', {
      organization_id,
      event_id: event.id,
      title: event.title,
      source_language: event.source_language,
      target_languages: event.target_languages,
    })

    res.status(201).json(event)
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(409).json({ error: 'Another live event already exists for this organization' })
    }
    next(err)
  }
})

async function transition(req, res, next, { fromStatuses, toStatus, type, extraData = {} }) {
  try {
    const { prisma, redis } = req.app.locals
    const { organization_id, event_id } = req.params

    const event = await prisma.event.findFirst({
      where: { id: event_id, organization_id },
    })
    if (!event) return res.status(404).json({ error: 'Event not found' })
    if (!fromStatuses.includes(event.status)) {
      return res.status(409).json({ error: `Cannot transition from ${event.status} to ${toStatus}` })
    }

    const updated = await prisma.event.update({
      where: { id: event_id },
      data: { status: toStatus, ...extraData },
    })

    await publish(redis, type, { organization_id, event_id })

    res.json(updated)
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(409).json({ error: 'Another live event already exists for this organization' })
    }
    next(err)
  }
}

// POST /api/admin/organizations/:organization_id/events/:event_id/pause
router.post('/:event_id/pause', (req, res, next) =>
  transition(req, res, next, { fromStatuses: ['live'], toStatus: 'paused', type: 'event:paused' })
)

// POST /api/admin/organizations/:organization_id/events/:event_id/resume
router.post('/:event_id/resume', (req, res, next) =>
  transition(req, res, next, { fromStatuses: ['paused'], toStatus: 'live', type: 'event:resumed' })
)

// POST /api/admin/organizations/:organization_id/events/:event_id/end
router.post('/:event_id/end', (req, res, next) =>
  transition(req, res, next, {
    fromStatuses: ['live', 'paused'],
    toStatus: 'completed',
    type: 'event:ended',
    extraData: { ended_at: new Date() },
  })
)

// GET /api/admin/organizations/:organization_id/events/current
router.get('/current', async (req, res, next) => {
  try {
    const { prisma } = req.app.locals
    const { organization_id } = req.params
    const event = await prisma.event.findFirst({
      where: { organization_id, status: { in: ['live', 'paused'] } },
      orderBy: { created_at: 'desc' },
    })
    res.json(event)
  } catch (err) { next(err) }
})

// GET /api/admin/organizations/:organization_id/events
router.get('/', async (req, res, next) => {
  try {
    const { prisma } = req.app.locals
    const { organization_id } = req.params
    const events = await prisma.event.findMany({
      where: { organization_id },
      orderBy: { created_at: 'desc' },
    })
    res.json(events)
  } catch (err) { next(err) }
})

export default router
