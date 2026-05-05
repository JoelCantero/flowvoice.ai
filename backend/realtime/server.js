import { WebSocketServer } from 'ws'
import { createClient } from 'redis'
import { v4 as uuidv4 } from 'uuid'

const port = process.env.PORT || 4000
const wss = new WebSocketServer({ port })

// Redis pub/sub: separate clients required for sub vs publish
const subscriber = createClient({ url: process.env.REDIS_URL })
const publisher = createClient({ url: process.env.REDIS_URL })

const REDIS_EVENTS_CHANNEL = 'flowvoice:events'

// Track active connections: clientId -> { ws, organization_id, role }
const connections = new Map()

await subscriber.connect()
await publisher.connect()

// Subscribe Redis -> broadcast to relevant clients
await subscriber.subscribe(REDIS_EVENTS_CHANNEL, (raw) => {
  try {
    const msg = JSON.parse(raw)
    broadcastToOrg(msg.organization_id, msg)
  } catch (err) {
    console.error('Invalid Redis message:', err)
  }
})

wss.on('connection', (ws) => {
  const clientId = uuidv4()
  connections.set(clientId, { ws, organization_id: null, role: null })
  console.log(`Client connected: ${clientId}`)

  ws.on('message', (data) => {
    try {
      const msg = JSON.parse(data.toString())
      handleMessage(clientId, msg, ws)
    } catch (err) {
      ws.send(JSON.stringify({ type: 'connection:warning', error: 'invalid_json' }))
    }
  })

  ws.on('close', () => {
    connections.delete(clientId)
    console.log(`Client disconnected: ${clientId}`)
  })

  ws.on('error', (err) => {
    console.error(`WebSocket error (${clientId}):`, err)
  })
})

function handleMessage(clientId, msg, ws) {
  const conn = connections.get(clientId)
  if (!conn) return

  switch (msg.type) {
    case 'subscribe':
      // Client subscribes to an organization channel
      conn.organization_id = msg.organization_id
      conn.role = msg.role || 'attendee'
      ws.send(JSON.stringify({
        type: 'connection:ready',
        organization_id: msg.organization_id,
      }))
      break

    case 'public:attendee:join':
    case 'public:attendee:leave':
    case 'public:attendee:language_change':
      // Forward to API via Redis (API processes attendee state)
      publisher.publish('flowvoice:client', JSON.stringify(msg))
      break

    default:
      ws.send(JSON.stringify({ type: 'connection:warning', error: 'unknown_message_type' }))
  }
}

function broadcastToOrg(organization_id, message) {
  const payload = JSON.stringify(message)
  for (const { ws, organization_id: connOrg } of connections.values()) {
    if (connOrg === organization_id && ws.readyState === ws.OPEN) {
      ws.send(payload)
    }
  }
}

console.log(`WebSocket server listening on port ${port}`)
