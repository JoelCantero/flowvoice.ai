import WebSocket from 'ws'
import { createClient } from 'redis'
import { v4 as uuidv4 } from 'uuid'

const port = process.env.PORT || 4000
const wss = new WebSocket.Server({ port })
const redis = createClient({ url: process.env.REDIS_URL })

// Track active connections per session
const connections = new Map()

await redis.connect()

// Subscribe to Redis for event broadcasting
redis.subscribe('translation:events', (msg) => {
  const event = JSON.parse(msg)
  broadcast(event)
})

wss.on('connection', (ws) => {
  const clientId = uuidv4()
  console.log(`Client connected: ${clientId}`)

  ws.on('message', (data) => {
    const msg = JSON.parse(data)
    handleMessage(clientId, msg, ws)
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
  // TODO: Implement message routing
  // - Join event
  // - Select language
  // - Receive translations
}

function broadcast(event) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(event))
    }
  })
}

console.log(`WebSocket server listening on port ${port}`)
