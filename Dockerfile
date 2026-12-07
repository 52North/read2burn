####################
# Build application

FROM node:lts-alpine AS builder

ENV READ2BURN_HOME="/app"

WORKDIR ${READ2BURN_HOME}

COPY . .

# Run a command inside the image
# If you are building your code for production
# RUN npm ci --omit=dev
# else
# RUN npm install
RUN apk update \
  && apk upgrade \
  && apk add --no-cache tzdata \
  && npm ci --omit=dev \
  && rm -rf ${READ2BURN_HOME}/docker

####################
# Create image

FROM alpine:3.23.3

# Your contact info
LABEL \
      org.opencontainers.image.authors="Jürrens, Eike Hinderk <e.h.juerrens@52north.org>" \
      org.opencontainers.image.description="transport passwords more secure by email" \
      org.opencontainers.image.licenses="Apache-2.0" \
      org.opencontainers.image.title="read2burn by wemove forked by 52n" \
      org.opencontainers.image.url="https://github.com/52North/read2burn" \
      org.opencontainers.image.vendor="52°North Spatial Information Research GmbH"

ENV READ2BURN_HOME="/app"

WORKDIR ${READ2BURN_HOME}

# Install ONLY nodejs (without npm), tzdata and tini.
# Create the non-root user "node" with uid/gid 1000 (same as the upstream image).
RUN apk update \
 && apk upgrade --no-cache \
 && apk add --no-cache \
            nodejs \
            tzdata \
            tini \
 && addgroup -g 1000 node \
 && adduser -D -H -u 1000 -G node -h "${READ2BURN_HOME}" -s /sbin/nologin node

COPY --from=builder --chown=node:node ${READ2BURN_HOME} .

# The app writes umzug.json to its working directory and the database to data/,
# hence both have to be owned by the non-root user. This has to happen before
# VOLUME is declared, otherwise the ownership of data/ would be discarded.
RUN mkdir -p "${READ2BURN_HOME}/data" \
 && chown node:node "${READ2BURN_HOME}" "${READ2BURN_HOME}/data"

EXPOSE 3300

VOLUME ["${READ2BURN_HOME}/data"]

ARG GIT_COMMIT
LABEL org.opencontainers.image.revision="${GIT_COMMIT}"
ENV GIT_COMMIT=${GIT_COMMIT}

ARG BUILD_DATE
LABEL org.opencontainers.image.created="${BUILD_DATE}"
ENV BUILD_DATE=${BUILD_DATE}

ARG BUILD_ID
RUN echo "<!-- Version: $BUILD_ID, Commit ID: $GIT_COMMIT, Build date: $BUILD_DATE -->" >> views/index.ejs

USER node

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "app.js"]
