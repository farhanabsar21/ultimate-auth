FROM node:20-alpine

WORKDIR /app

RUN corepack enable

COPY . .

RUN pnpm install --no-frozen-lockfile

WORKDIR /app/apps/web-demo

EXPOSE 5173

CMD ["pnpm", "dev", "--host"]