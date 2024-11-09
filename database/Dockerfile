FROM postgres:17.0

ARG DB_NAME

ARG db_USER

ARG db_PASS

ENV POSTGRES_DB=${DB_NAME}

ENV POSTGRES_USER=${db_USER}

ENV POSTGRES_PASSWORD=${db_PASS}

COPY Database_creation.sql /docker-entrypoint-initdb.d/

EXPOSE 5432