# 🛒 E-Commerce Microservices Architecture

Este es un proyecto basado en una arquitectura de microservicios desarrollada con **Node.js** y **NestJS**. Utiliza diferentes bases de datos (PostgreSQL, MongoDB, SQLite) y un sistema de mensajería basado en **NATS/TCP** para permitir la comunicación ágil y eficiente entre los distintos servicios.

## 📁 Estructura del Proyecto

El proyecto está dividido en varios directorios, donde cada uno aloja una pieza clave de nuestra arquitectura:

- 🚪 **`client-gateway`**: Actúa como el **API Gateway** del ecosistema. Es el único punto de entrada público expuesto en el puerto `3000`. Se encarga de recibir las peticiones HTTP realizadas por los clientes y enrutarlas internamente a través de mensajes hacia los demás microservicios vía NATS.
- 📦 **`products-ms`**: Microservicio encargado de la gestión del catálogo de productos. Utiliza **Prisma ORM** junto con una base de datos **SQLite** (`dev.db`). Es accesible internamente y expone el puerto `3001`.
- 🛍️ **`orders-ms`**: Microservicio responsable de la creación y gestión de órdenes (pedidos) realizados por los clientes. Este servicio interactúa con una base de datos relacional robusta como **PostgreSQL**, utilizando también **Prisma ORM**. Expone el puerto `3002`.
- 📝 **`details-ms`**: Microservicio encargado de procesar detalles adicionales asociadas al e-commerce. Debido a que maneja datos que podrían no ser rígidamente estructurados, realiza persistencia en una base de datos NoSQL utilizando **MongoDB** a través del ODM **Mongoose**. Expone el puerto `3003`.

Archivos importantes en la raíz:

- 🐳 **`compose.yml`**: Archivo de **Docker Compose** que orquesta y levanta toda la infraestructura. Define las bases de datos (PostgreSQL, MongoDB), el servidor de mensajería (NATS), y la declaración de todos los contenedores para levantar en modo desarrollo a los 4 microservicios.

## 🛠️ Stack Tecnológico

- **Framework**: [NestJS](https://nestjs.com/) v11
- **Broker de Mensajería**: [NATS](https://nats.io/)
- **Bases de Datos**: PostgreSQL, MongoDB, SQLite
- **ORMs/ODMs**: Prisma, Mongoose
- **Contenedores e Infraestructura**: Docker, Docker Compose

---

## 🚀 Cómo inicializar y levantar el proyecto

Sigue las siguientes instrucciones para arrancar de forma exitosa el ecosistema completo en tu entorno local.

### 1. Pre-requisitos

Asegúrate de contar con las siguientes herramientas instaladas:

- [Node.js](https://nodejs.org/) (Versión 22.x o compatible recomendada)
- [Docker](https://www.docker.com/) instanciando el Docker Engine.
- npm (Gestor de paquetes de Node)

### 2. Instalación de dependencias

El proyecto está configurado para levantar usando volúmenes locales en Docker. Por ende, debes tener instalados los módulos en el directorio `node_modules` de cada microservicio antes de encender los contenedores Node. Instalalos rápidamente ejecutando desde la raíz:

```bash
cd client-gateway && npm install && cd ..
cd products-ms && npm install && cd ..
cd orders-ms && npm install && cd ..
cd details-ms && npm install && cd ..
```

### 3. Configuración y Migraciones de Base de Datos

Dado que **`products-ms`** y **`orders-ms`** utilizan Prisma, debes generar los clientes y crear la estructura / tablas en la base de datos antes de que los emitas.

Primero, encendemos de manera aislada **únicamente** los servicios de bases de datos junto con el servidor NATS desde Docker:

```bash
docker compose up -d nats-server orders-db details-db
```

Luego, una vez que PostgreSQL esté encendido, procedemos a realizar un `db push` en los microservicios usando Prisma para provisionarlos con sus respectivos esquemas:

```bash
# Sincronizar Prisma en el microservicio de Productos (Sqlite)
cd products-ms
npx prisma db push
cd ..

# Sincronizar Prisma en el microservicio de Órdenes (PostgreSQL)
cd orders-ms
npx prisma db push
cd ..
```

_Nota: `details-ms` utiliza MongoDB directamente con Mongoose, por lo tanto creará las colecciones requeridas la primera vez que intente guardar un registro en ella y no necesita una migración preconfigurada._

### 4. Levantar la infraestructura completa

Inmediatamente después de aplicar las migraciones y asegurarte de que `node_modules` exista, puedes levantar la aplicación integralmente corriendo el siguiente comando a nivel raíz:

```bash
docker compose up
```

Este comando enganchará el resto de contenedores (`client-gateway`, `orders-ms`, `products-ms`, `details-ms`). Al estar los contenedores configurados con el comando `npm run start:dev` y volumen atado directamente hacia tus directorios, tendrás habilitada la recarga en vivo (hot-reload) durante tu desarrollo localmente.

Una vez que los microservicios inicien y se conecten al servidor NATS correctamente, tu sistema estará activo.

👉 El **API Gateway** estará escuchando las peticiones HTTP en: **`http://localhost:3000`**
