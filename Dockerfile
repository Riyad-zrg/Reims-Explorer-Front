ARG NODEJS_VERSION=alpine3.21
ARG NGINX_VERSION=1.27.3

FROM node:${NODEJS_VERSION} AS sae4_10_dev

WORKDIR /sae410-front

COPY package.json package-lock.json /sae410-front/

RUN npm install;\
    set -eux;

VOLUME ["/sae410-front/node_modules"]

EXPOSE 5173

CMD [ "npm", "run", "dev", "--", "--host" ]