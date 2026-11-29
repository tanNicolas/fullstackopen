FROM node:24-slim

WORKDIR /usr/src/app

COPY --chown=node:node . .

COPY . .

RUN npm ci

USER node

CMD [ "npm", "run", "dev", "--", "--host" ]
