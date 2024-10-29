ARG BRANCH="dev"

FROM node:23 AS build

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY . .

RUN npm run build

FROM node:23

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY --from=build /app/public ./public
COPY --from=build /app/build ./build

EXPOSE 3000

ENV NODE_ENV=${BRANCH}

CMD [ "npm", "start" ]