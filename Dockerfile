FROM dhi.io/bun:1-dev AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
# sveltekit validates runtime env while analysing routes, the real values come at runtime
RUN AIRTABLE_API_KEY= AIRTABLE_BASE_ID= DATABASE_URL= HACKCLUB_CLIENT_ID= HACKCLUB_CLIENT_SECRET= HACKCLUB_REDIRECT_URI= bun run build \
	&& rm -rf node_modules \
	&& bun install --frozen-lockfile --production --ignore-scripts

FROM dhi.io/bun:1
WORKDIR /app
COPY --from=build --chown=65532:65532 /app/build build/
COPY --from=build --chown=65532:65532 /app/node_modules node_modules/
COPY --from=build --chown=65532:65532 /app/migrations migrations/
COPY --from=build --chown=65532:65532 /app/package.json /app/server.js /app/knexfile.js ./
ENV NODE_ENV=production
ENV PORT=3000
USER 65532
EXPOSE 3000
CMD ["bun", "server.js"]
