FROM node:24-alpine3.21
# Env
ENV TIME_ZONE=UTC

# Create Directory for the Container
WORKDIR /usr/src/app

RUN npm install -g pnpm
RUN pnpm config set store-dir /usr/src/app/.pnpm-store

COPY src/package.json src/pnpm-lock.yaml ./
RUN pnpm install

# Copy all other source code to work directory
# ADD . /usr/src # mount overrides this

# Start
CMD ["pnpm", "dev"]
EXPOSE 3000