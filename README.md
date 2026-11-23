<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Products Microservice

Microservicio de productos construido con NestJS, Prisma y SQLite.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea el archivo `.env` a partir de la plantilla.

   En PowerShell:

   ```powershell
   Copy-Item .env.template .env
   ```

   En macOS o Linux:

   ```bash
   cp .env.template .env
   ```

3. Abre `.env` y revisa sus valores:

   ```env
   PORT=3000
   DATABASE_URL='file:../dev.db'
   ```

   `PORT` es el puerto TCP donde escuchará el microservicio. `DATABASE_URL` apunta a la base de datos SQLite.

## Base de datos

Genera el cliente de Prisma:

```bash
npx prisma generate
```

Aplica las migraciones existentes:

```bash
npx prisma migrate deploy
```

Para crear una nueva migración durante el desarrollo:

```bash
npx prisma migrate dev --name nombre_de_la_migracion
```

Para consultar los datos con Prisma Studio:

```bash
npx prisma studio
```

## Ejecutar la aplicación

Modo desarrollo:

```bash
npm run start:dev
```

Modo normal:

```bash
npm run start
```

Modo producción:

```bash
npm run build
npm run start:prod
```

## Calidad y formato

Ejecutar ESLint:

```bash
npm run lint
```

Corregir automáticamente los problemas compatibles:

```bash
npm run lint:fix
```

Ver los errores de ESLint en tiempo real mientras editas:

```bash
npm run lint:watch
```

Formatear el código con Prettier:

```bash
npm run format
```

Verificar el formato sin modificar archivos:

```bash
npm run format:check
```

## Pruebas

```bash
npm run test
npm run test:e2e
npm run test:cov
```
