FROM node:20-alpine
WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 apiuser \
    && chown -R apiuser:nodejs /app

USER apiuser
EXPOSE 5000
ENV PORT=5000

CMD ["node", "server.js"]
