Exercise 1 – Single Service

Objective: Learn the basics of Docker Compose with a single container

Instructions:

Create a docker-compose.yaml file to run a simple Node.js app (index.js) that prints “Hello Compose”.

Use the node:20-alpine image.

Map port 3000 from the container to the host.

Run the container using docker compose up.

Starter files:

Creat or edit index.js with the following:

console.log("Hello Compose");

then create docker-compose.yaml starting with:

services: app: image: working_dir: volumes:

Exercise 2: Exercise 2 – App + Database

Objective: Learn multi-service Compose with dependencies

Instructions:

Create a Node.js app that connects to PostgreSQL.

Define two services: app and db.

Set environment variables for the database password.

Add a volume for persistent database storage.

Use depends_on to ensure db starts before app.

Starter files:

create or edit index.js with the following code:

const { Client } = require("pg");

const client = new Client({ host: process.env.DB_HOST, user: "postgres", password: process.env.POSTGRES_PASSWORD, database: "postgres", });

client.connect() .then(() => console.log("Connected to DB")) .catch((err) => console.error(err));

Next: write docker-compose.yaml

Exercise 3 – Full Stack Web App with Redis

Objective: Advanced multi-service Compose

Instructions:

Build a full-stack app:

Node.js backend

PostgreSQL database

Redis cache

Define all three services in docker-compose.yaml.

Configure environment variables and networking so all services communicate.

Map ports for backend and database.

Add volumes for persistent storage (database + Redis).

Hint! define:

services, app, environment and volumes. Exercise 3 – Full Stack Web App with Redis

Objective: Advanced multi-service Compose

Instructions:

Build a full-stack app:

Node.js backend

PostgreSQL database

Redis cache

Define all three services in docker-compose.yaml.

Configure environment variables and networking so all services communicate.

Map ports for backend and database.

Add volumes for persistent storage (database + Redis).

Expected docker-compose.yaml:

version: "3.9"

services: db: image: postgres:15 environment: POSTGRES_PASSWORD: example volumes: - db_data:/var/lib/postgresql/data ports: - "5432:5432"

redis: image: redis:7-alpine ports: - "6379:6379"

app: image: node:20-alpine working_dir: /app volumes: - .:/app command: node index.js depends_on: - db - redis environment: DB_HOST: db REDIS_HOST: redis ports: - "3000:3000"

volumes: db_data:

✅ Notes for Students

Exercise 1: Single service → learn image, volumes, ports, command.

Exercise 2: Multi-service → learn depends_on, environment variables, volumes.

Exercise 3: Advanced → full-stack setup with multiple services, persistent storage, networking.