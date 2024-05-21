FROM node:20-alpine as builder
WORKDIR /app
COPY . .

RUN npm install -g pnpm
RUN pnpm install
RUN npm install -g typescript
RUN pnpm build