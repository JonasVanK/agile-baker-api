ARG BRANCH="dev"

FROM node:23 AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

FROM node:23

WORKDIR /app

COPY package*.json ./

RUN npm install

RUN apt-get update -y

RUN apt-get upgrade -y

COPY --from=build /app/dist ./dist

COPY --from=build /app/.env ./

EXPOSE 3000

ENV NODE_ENV=${BRANCH}

CMD [ "npm", "run", "serve" ]