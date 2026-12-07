FROM node:22-alpine3.22

WORKDIR /usr/src/app

COPY  package.json ./
COPY  package-lock.json ./

RUN npm install

COPY . .

# Prisma loads DATABASE_URL while generating the client during the image build.
# Compose environment variables are only available when the container starts.
ENV DATABASE_URL=file:../dev.db


EXPOSE 3000
