FROM node:20-alpine
WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache openssl

COPY package*.json ./
COPY prisma ./prisma
RUN npm ci --omit=dev && npx prisma generate

COPY . .

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 apiuser \
    && chown -R apiuser:nodejs /app

USER apiuser
EXPOSE 5000
ENV PORT=5000

CMD ["sh", "-c", "npx prisma db push --accept-data-loss --skip-generate && node server.js"]
