# The Oriel demo store (oriel.mirrortry.com): a standalone Next.js server.
#   docker buildx build --platform linux/amd64 --build-arg NEXT_PUBLIC_MIRRORTRY_KEY=mt_pub_… -t mirrortry-oriel .
FROM node:24-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG NEXT_PUBLIC_SITE_URL=https://oriel.mirrortry.com
ARG NEXT_PUBLIC_MIRRORTRY_URL=https://app.mirrortry.com
ARG NEXT_PUBLIC_MIRRORTRY_KEY
ARG LOCAL_CATALOG=data-oriel/catalog.json
ENV NEXT_TELEMETRY_DISABLED=1 NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL NEXT_PUBLIC_MIRRORTRY_URL=$NEXT_PUBLIC_MIRRORTRY_URL \
    NEXT_PUBLIC_MIRRORTRY_KEY=$NEXT_PUBLIC_MIRRORTRY_KEY LOCAL_CATALOG=$LOCAL_CATALOG
RUN pnpm build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
# The image cache is a volume on the VPS: it takes this owner when first mounted.
RUN mkdir -p .next/cache && chown node:node .next/cache
USER node
EXPOSE 3000
CMD ["node", "server.js"]
