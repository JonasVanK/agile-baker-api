FROM node:23 AS build

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

COPY ./ ./

RUN npm run build

FROM node:23

COPY package.json package-lock.json ./

RUN npm install

COPY --from=build /app/dist/ .

EXPOSE 3000

ENV NODE_ENV=${BRANCH}

CMD ["node", "main.js"]