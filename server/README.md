# Meridian API

Express + MongoDB backend. See ../docs/API.md and ../docs/DATABASE_SCHEMA.md.

## Run
```bash
npm install
cp ../.env.example ../.env   # or create server/.env
npm run dev
```

## Structure
```
server/
├── index.js            # app entry: middleware, routes, boot
├── config/db.js        # Mongo connection
├── models/index.js     # Mongoose schemas
├── middleware/         # auth (JWT/RBAC), validate, error
├── controllers/        # auth controller
├── routes/             # auth + resource routes
└── utils/              # email (Resend/Nodemailer), cloudinary
```
