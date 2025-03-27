ARG NODEJS_VERSION=alpine3.21
ARG NGINX_VERSION=1.27.3


# Phase de développement node


FROM node:${NODEJS_VERSION} AS sae4_10_dev

WORKDIR /sae410-front

COPY package.json package-lock.json /sae410-front/

RUN set -eux;\
    npm install

VOLUME ["/sae410-front/node_modules"]

EXPOSE 5173

CMD [ "npm", "run", "dev", "--", "--host" ]


# Phase de production node


FROM sae4_10_dev AS sae4_10_build

COPY public/ public/
COPY src/ src/
COPY index.html .
COPY vite.config.js .

RUN set -eux;\
    npm run build


# Phase de production nginx


FROM nginx:${NGINX_VERSION}-alpine AS sae4_10_nginx

COPY docker/nginx/default.conf /etc/nginx/conf.d/

COPY --from=sae4_10_build /sae410-front/dist /sae410-front/build

# run docker build -t maxencepzt/sae-front:1.0.0