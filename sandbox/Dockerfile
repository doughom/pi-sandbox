# syntax=docker/dockerfile:1

# https://hub.docker.com/layers/astral/uv/latest
FROM astral/uv:latest@sha256:63f073253f2826c7776cfd6072c08003422c4ada0ed87c7edc734ad2358f2c7f AS uv

FROM debian:trixie-slim@sha256:faa19aad47c2bab02ff384beff2e98af8a452d6a089015a639b502e123d48979 AS node
WORKDIR /node
COPY node-download.sh node-pubring.kbx .
RUN ./node-download.sh

FROM debian:trixie-slim@sha256:faa19aad47c2bab02ff384beff2e98af8a452d6a089015a639b502e123d48979
COPY --from=uv /uv /uvx /usr/local/bin/
COPY --from=node /node/extracted /usr/local/
COPY cmd.sh microsoft.gpg microsoft.list package.json package-lock.json /

RUN mkdir -p /etc/skel/.pi/agent/extensions/
COPY --chmod=u=rwX,go=rX agent /etc/skel/.pi/agent/
RUN --mount=type=bind,source=install.sh,target=/install.sh /install.sh

ENV UV_PROJECT_ENVIRONMENT=/home/agent/.cache/venv
USER agent
CMD ["/cmd.sh"]
