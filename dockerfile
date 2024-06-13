FROM node:18

WORKDIR /USR/app

COPY package.json pnpm-lock.yaml ./

RUN npm i -g pnpm

RUN pnpm install

COPY . .

EXPOSE 3333

CMD [ "pnpm", "dev" ]