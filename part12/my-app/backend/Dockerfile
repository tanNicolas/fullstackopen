FROM node:24-slim AS builder

WORKDIR /usr/src/app

COPY package.json package-lock.json ./

RUN npm ci

COPY tsconfig.json ./

COPY src/ ./src/

COPY data/ ./data/

RUN npm run build

FROM node:24-slim AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production

COPY package.json package-lock.json ./

RUN npm ci --omit=dev

COPY --from=builder /usr/src/app/dist ./dist

USER node

CMD [ "npm", "run", "start:prod" ]