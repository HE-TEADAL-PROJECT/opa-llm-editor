FROM --platform=linux/amd64 node:22.5.1-bullseye AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .
RUN npm run build
# RUN npm prune --production

FROM --platform=linux/amd64 node:22.5.1-bullseye
WORKDIR /app
RUN curl -L -o /bin/opa https://github.com/open-policy-agent/opa/releases/download/v0.66.0/opa_linux_amd64 && chmod 777 /bin/opa
COPY --from=builder /app/build build/
COPY --from=builder /app/node_modules node_modules/
COPY package.json .
EXPOSE 5173
# ENV NODE_ENV=production
ENV NODE_ENV=development
ENV PORT=5173
CMD [ "node", "build" ]