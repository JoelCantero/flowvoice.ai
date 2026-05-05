import { useEffect, useState } from 'react'

const WS_URL = import.meta.env.VITE_WS_URL || (
  window.location.protocol === 'https:'
    ? `wss://${window.location.host}/ws`
    : `ws://${window.location.host}/ws`
)

const ORG_ID = import.meta.env.VITE_DEMO_ORG_ID || 'demo-org'

const STATUS_LABEL = {
  idle: 'Idle',
  live: 'Live',
  paused: 'Paused',
  completed: 'Completed',
  unknown: 'Connecting…',
}

const STATUS_COLOR = {
  idle: 'bg-gray-500',
  live: 'bg-red-500 animate-pulse',
  paused: 'bg-yellow-500',
  completed: 'bg-green-600',
  unknown: 'bg-blue-400',
}

export default function App() {
  const [status, setStatus] = useState('unknown')
  const [eventId, setEventId] = useState(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const ws = new WebSocket(WS_URL)

    ws.onopen = () => {
      setConnected(true)
      ws.send(JSON.stringify({
        type: 'subscribe',
        organization_id: ORG_ID,
        role: 'attendee',
      }))
    }

    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data)
      switch (msg.type) {
        case 'event:started':
          setStatus('live')
          setEventId(msg.event_id)
          break
        case 'event:paused':
          setStatus('paused')
          break
        case 'event:resumed':
          setStatus('live')
          break
        case 'event:ended':
          setStatus('completed')
          break
      }
    }

    ws.onclose = () => setConnected(false)
    ws.onerror = (err) => console.error('WS error:', err)

    return () => ws.close()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur rounded-2xl p-8 max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-white mb-2">FlowVoice.ai</h1>
        <p className="text-blue-100 mb-6">Real-time translation</p>

        <div className="flex items-center justify-center gap-3 mb-4">
          <span className={`inline-block w-3 h-3 rounded-full ${STATUS_COLOR[status]}`} />
          <span className="text-white font-medium">{STATUS_LABEL[status]}</span>
        </div>

        {eventId && (
          <p className="text-blue-100 text-sm font-mono">Event: {eventId.slice(0, 8)}…</p>
        )}

        <p className="text-blue-200 text-xs mt-4">
          {connected ? 'Connected to live channel' : 'Disconnected'}
        </p>
      </div>
    </div>
  )
}
