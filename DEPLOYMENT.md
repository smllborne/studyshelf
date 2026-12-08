# StudyShelf Deployment

## Overview

| Part | Host | Status | URL |
|---|---|---|---|
| Backend (`api/`) | Render (Web Service) | Live | https://studyshelf-p155.onrender.com |
| Database | PostgreSQL, hosted online (TODO: Neon or Supabase) | TODO: confirm with `/resources` | private |
| Frontend (`client/`) | TODO | Not yet deployed | TODO |

## Backend (`api/`)

### 1. Database
Local development uses a PostgreSQL database on localhost. The live app needs an online one.

1. Create an online PostgreSQL project and copy its connection string.
2. From `api/`, apply the migrations to it:

```bash
DATABASE_URL='<online-connection-string>' npx prisma migrate deploy
```

### 2. Render settings

| Setting | Value |
|---|---|
| Root Directory | `api` |
| Runtime | Node |
| Branch | `main` |
| Build Command | `npm install --include=dev && npm run build` |
| Start Command | `npm run start:prod` |
| Instance Type | Free |

The `build` script is `prisma generate && nest build`, because the generated Prisma client is not committed to Git.

### 3. Environment variables

| Key | Purpose |
|---|---|
| `DATABASE_URL` | Online database connection string |
| `JWT_SECRET` | Signs login tokens |
| `NODE_VERSION` | `26.14.0` |
| `CLIENT_URL` | Frontend address allowed by CORS (add after the frontend is deployed) |

Real values are never committed. See `api/.env.example`.

### 4. Check the deployment
- `GET /` returns `Hello World!`
- `GET /resources` returns a list (empty on a new database)

## Frontend (`client/`)

To be completed when the frontend is deployed.

## Issues resolved

| Problem | Cause | Fix |
|---|---|---|
| `Cannot find module dist/app.module.js` (local production run) | Incomplete build output | Deleted `dist` and `*.tsbuildinfo`, set `incremental` to `false`, rebuilt |
| Live server could not use the local database | `localhost` on Render means Render's own machine | Used an online database |
| `Missing script: "build"` on Render | Render was not building from `api/` | Set Root Directory to `api` |
| `Cannot find module '@nestjs/jwt'` on Render | Package missing from `api/package.json` | Installed it inside `api/` |