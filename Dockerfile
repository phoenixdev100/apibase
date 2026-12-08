# apibase - zero-dependency Node.js HTTP server
FROM node:20-alpine

# Create app directory
WORKDIR /usr/src/app

# Copy package files first for better layer caching
COPY package.json ./

# Install only production deps (none currently, but future-proof)
RUN npm ci --omit=dev || npm install --omit=dev

# Copy application code
COPY src/ ./src/

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001
USER nodejs

# Environment
ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/health', (r) => { process.exit(r.statusCode === 200 ? 0 : 1) })"

CMD ["node", "src/server.js"]
