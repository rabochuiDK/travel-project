FROM node:18.18-alpine
WORKDIR /travel-app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
CMD ["npm","start"]
