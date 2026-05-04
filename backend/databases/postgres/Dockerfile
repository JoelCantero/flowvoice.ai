FROM postgres:16-alpine

COPY init.sql /docker-entrypoint-initdb.d/

ENV POSTGRES_DB=flowvoice
ENV POSTGRES_USER=flowvoice
