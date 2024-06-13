FROM node:latest

WORKDIR /USR/app

COPY package.json pnpm-lock.yaml ./

RUN npm i -g pnpm

COPY . .

EXPOSE 3333

CMD [ "pnpm", "dev" ]