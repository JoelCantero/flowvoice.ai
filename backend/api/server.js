import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { PrismaClient } from '@prisma/client'
import { createClient } from 'redis'
import authRoutes from './routes/auth.js'
import adminRoutes from './routes/admin.js'
import publicRoutes from './routes/public.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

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

// Apply post-push SQL (partial unique indexes Prisma cannot model)
async function applyPostPushSQL() {
  const sqlPath = path.join(__dirname, 'prisma', 'post-push.sql')
  if (!fs.existsSync(sqlPath)) return
  const sql = fs.readFileSync(sqlPath, 'utf8')
  const statements = sql.split(/;\s*\n/).map(s => s.trim()).filter(Boolean)
  for (const stmt of statements) {
    await prisma.$executeRawUnsafe(stmt)
  }
  console.log(`Applied ${statements.length} post-push SQL statement(s)`)
}

// Start
async function start() {
  await redis.connect()
  await applyPostPushSQL()
  app.listen(port, () => {
    console.log(`API listening on port ${port}`)
  })
}

start().catch(err => {
  console.error('Startup failed:', err)
  process.exit(1)
})
