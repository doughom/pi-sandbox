# syntax=docker/dockerfile:1

# https://hub.docker.com/layers/astral/uv/latest
FROM astral/uv:latest@sha256:32a7bb39b496babbd997b0a39a4d66c126bdaf5661b302bf6f06abda8deca6ff AS uv

FROM debian:trixie-slim@sha256:faa19aad47c2bab02ff384beff2e98af8a452d6a089015a639b502e123d48979 AS node
WORKDIR /node
COPY node-download.sh node-pubring.kbx .
RUN ./node-download.sh

FROM debian:trixie-slim@sha256:faa19aad47c2bab02ff384beff2e98af8a452d6a089015a639b502e123d48979
COPY --from=uv /uv /uvx /usr/local/bin/
COPY cmd.sh package.json package-lock.json /
COPY --from=node /node/extracted /usr/local/

RUN mkdir -p /etc/skel/.pi/agent/extensions/
COPY --chmod=u=rwX,go=rX agent /etc/skel/.pi/agent/
RUN --mount=type=bind,source=node-install.sh,target=/node-install.sh /node-install.sh

ENV UV_PROJECT_ENVIRONMENT=/home/agent/.cache/venv
USER agent
CMD ["/cmd.sh"]
