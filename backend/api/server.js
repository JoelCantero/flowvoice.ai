import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'
import { createClient } from 'redis'
import authRoutes from './routes/auth.js'
import adminRoutes from './routes/admin.js'
import publicRoutes from './routes/public.js'

const app = express()
const port = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// DB + Cache
const prisma = new PrismaClient()
const redis = createClient({ url: process.env.REDIS_URL })

// Services available
app.locals.prisma = prisma
app.locals.redis = redis

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/public', publicRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: err.message })
})

// Start
redis.connect().then(() => {
  app.listen(port, () => {
    console.log(`API listening on port ${port}`)
  })
}).catch(err => {
  console.error('Redis connection failed:', err)
  process.exit(1)
})
