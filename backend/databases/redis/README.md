# Redis

In-memory cache and pub/sub message bus.

## Used by

- API (`backend/api`) — session cache, rate limiting
- WebSocket (`backend/realtime`) — pub/sub for event broadcast

## Access

```bash
docker compose exec redis redis-cli
```

## Commands

```
# Subscribe to translation events
SUBSCRIBE translation:events

# Publish test event
PUBLISH translation:events "{\"type\":\"subtitle\",\"text\":\"Hello\"}"
```
