FROM node:24-slim

WORKDIR /usr/src/app

RUN chown node:node /usr/src/app

COPY --chown=node:node package*.json ./

USER node

RUN npm ci

COPY --chown=node:node . .

CMD ["npm", "run", "dev", "--", "--host"]