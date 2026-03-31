FROM node:20-alpine

WORKDIR /app

RUN corepack enable

COPY . .

RUN pnpm install --no-frozen-lockfile

WORKDIR /app/apps/api

EXPOSE 5000

CMD ["pnpm", "dev"]