FROM node:24-alpine3.21
# Env
ENV TIME_ZONE=UTC

# Create Directory for the Container
WORKDIR /usr/src/app

# Build argument to control production build
ARG BUILD_ENV=development

RUN npm install -g pnpm
RUN pnpm config set store-dir /usr/src/app/.pnpm-store

COPY src/package.json src/pnpm-lock.yaml ./
RUN pnpm install

# Copy source code only for production builds
# In development, docker-compose volume mount overrides this
COPY src/ ./

# Conditional build for production
RUN if [ "$BUILD_ENV" = "production" ]; then pnpm build; fi

# Start
CMD if [ "$BUILD_ENV" = "production" ]; then pnpm start; else pnpm dev; fi
EXPOSE 3000