FROM node:20-alpine

COPY zscaler-root.crt /etc/ssl/certs/zscaler-root.crt
COPY ryanco-ca.crt /etc/ssl/certs/ryanco-ca.crt

RUN cat /etc/ssl/certs/zscaler-root.crt >> /etc/ssl/cert.pem \
 && cat /etc/ssl/certs/ryanco-ca.crt >> /etc/ssl/cert.pem

RUN apk add --no-cache ca-certificates && update-ca-certificates

WORKDIR /app
COPY package*.json ./

# 👇 Add this
ENV NODE_EXTRA_CA_CERTS=/etc/ssl/certs/zscaler-root.crt

RUN npm install
COPY . .

CMD ["npm", "run", "dev"]
