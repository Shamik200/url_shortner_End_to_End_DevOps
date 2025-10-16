FROM node:18-alpine

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application code
COPY . .

# Ensure /data exists and is writable by the 'node' user
RUN mkdir -p /data && chown -R node:node /data

# Use non-root user
USER node

EXPOSE 3001

CMD ["npm", "start"]