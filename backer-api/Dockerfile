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

RUN npm install --production

COPY --from=build /app/dist ./dist

EXPOSE 3000

ENV NODE_ENV=${BRANCH}

CMD [ "npm", "run", "serve" ]