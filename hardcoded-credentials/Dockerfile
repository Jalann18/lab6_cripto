FROM alpine:latest AS base

FROM base AS build

RUN apk add --no-cache g++

WORKDIR /opt/app

COPY main.cpp main.cpp

RUN g++ -O3 main.cpp -o main

FROM base AS final

RUN apk add --no-cache libstdc++ socat

ARG UID=10001
RUN adduser \
    --disabled-password \
    --gecos "" \
    --home "/nonexistent" \
    --shell "/sbin/nologin" \
    --no-create-home \
    --uid "${UID}" \
    appuser
USER appuser

WORKDIR /opt/app

COPY --from=build /opt/app/main main

CMD [ "socat", "TCP-LISTEN:8080,fork,reuseaddr,shut-none", "EXEC:./main,end-close" ]
