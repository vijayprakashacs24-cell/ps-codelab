FROM node:22-bookworm-slim

# Install native C++, C, Python 3, and Java (JDK) toolchains
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        g++ \
        gcc \
        python3 \
        default-jdk-headless \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json ./
COPY server.js ./
COPY data ./data
COPY public ./public

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "server.js"]
