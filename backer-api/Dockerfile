ARG BRANCH="dev"

FROM node:23 AS build

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --only=development

COPY . .

CMD ["node", "index.js"]

FROM node:23

WORKDIR /usr/src/app

COPY --from=build /usr/src/app .

EXPOSE 3000

ENV NODE_ENV=${BRANCH}

CMD [ "node", "index.js" ]