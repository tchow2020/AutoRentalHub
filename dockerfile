FROM node

WORKDIR /USR/app

COPY package.json ./

RUN npm install

COPY . .

EXPOSE 6661

CMD ["npm", "run", "dev"]