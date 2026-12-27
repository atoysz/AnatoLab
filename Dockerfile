# Stage 1: Build Vite + React + TypeScript production bundle
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Optional build-time Gemini API key (can also be supplied by users at runtime in API Settings)
ARG VITE_GEMINI_API_KEY=""
ENV VITE_GEMINI_API_KEY=${VITE_GEMINI_API_KEY}

RUN npm run build

# Stage 2: Serve static bundle via Nginx on Cloud Run port 8080
FROM nginx:alpine AS runner

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
