FROM node:20-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 wsuser \
    && chown -R wsuser:nodejs /app

USER wsuser
EXPOSE 4000

CMD ["node", "server.js"]
