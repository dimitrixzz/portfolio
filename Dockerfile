FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY index.html manifest.webmanifest ./
COPY css ./css
COPY js ./js
COPY assets ./assets
EXPOSE 80
