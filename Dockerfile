FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV HUSKY=0

COPY package.json package-lock.json ./
COPY tools/*.tgz ./tools/
RUN npm ci --include=dev --no-audit --no-fund

COPY vite.config.ts tsconfig.json ./
COPY build/ ./build/
COPY public/ ./public/
COPY src/ ./src/
COPY test/ ./test/
RUN npm run build

FROM nginx/nginx-unprivileged:stable-alpine
COPY build/build.nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /srv/app/
USER nginx
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
