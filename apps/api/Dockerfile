FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json tsconfig.base.json ./
COPY apps/api/package.json ./apps/api/package.json
COPY apps/api/tsconfig.json ./apps/api/tsconfig.json
COPY packages/shared-contracts/package.json ./packages/shared-contracts/package.json
COPY packages/shared-contracts/tsconfig.json ./packages/shared-contracts/tsconfig.json
COPY packages/shared-utils/package.json ./packages/shared-utils/package.json
COPY packages/shared-utils/tsconfig.json ./packages/shared-utils/tsconfig.json

RUN npm ci

COPY apps/api/src ./apps/api/src
COPY packages/shared-contracts/src ./packages/shared-contracts/src
COPY packages/shared-utils/src ./packages/shared-utils/src

RUN npm run build -w @shared/contracts && npm run build -w @shared/utils && npm run build -w api

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app /app

EXPOSE 3000
CMD ["node", "apps/api/dist/main.js"]
