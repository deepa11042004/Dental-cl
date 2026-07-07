@AGENTS.md

# Dental Clinic CRM & Website
## Project Development Instructions

# Project Overview

This is a lightweight Dental Clinic CRM.

The application has two parts:

1. Public Website
2. Admin CRM

The CRM is used for managing website content and appointments.

---

# Technology Stack

## Frontend

- Next.js (Latest)
- React
- TypeScript
- Tailwind CSS
- Axios
- React Hook Form
- Zod Validation

Location

```
frontend/
```

---

## Backend

- Node.js
- Express.js
- Sequelize ORM
- MySQL
- JWT Authentication
- Multer (Image Upload)
- Bcrypt
- CORS
- dotenv

Location

```
backend/
```

---

# Database

We have already designed the database.

SQL File

```
public/db_schema/clinic os-1783333729.sql
```

Use this SQL file.

You can redesign the schema

---

# Local Database

Database Name

```
dental_clinic_db
```

Host

```
localhost
```

Username

```
root
```

Password

```
(blank)
```

Port

```
3306
```

The application must connect automatically using Sequelize.

---

# Images

Images are stored here

```
<path>
```

Use this location for image uploads and retrieval.

Store only the image path inside the database.

---

# Folder Structure

Create a clean architecture.

```
project

│

├── frontend

│

├── backend

│

├── public

│     └── db_schema

│            clinic os-1783333729.sql

│

└── README.md

```

---

# Backend Folder Structure

Use proper architecture.

```
backend

src

config

controllers

routes

middlewares

services

repositories

models

helpers

validators

utils

uploads

docs

app.js

server.js

```


# Coding Standards

Follow

- SOLID Principles
- Clean Code
- DRY Principle
- Repository Pattern
- Service Layer Pattern
- MVC Architecture
- Reusable Components

Never write business logic inside routes.

Routes should only call controllers.

Controllers should only call services.

Services should call repositories/models.

---

# Code Comments

Write proper comments.

Every controller should contain comments.

Every service should contain comments.

Complex logic should be explained.

Every API should have comments.

---

# Environment Variables

Create

```
backend/.env
```

Example

```
PORT=5000

DB_HOST=localhost

DB_PORT=3306

DB_NAME=dental_clinic_db

DB_USER=root

DB_PASSWORD=

JWT_SECRET=change_this

UPLOAD_PATH=uploads
```

---

