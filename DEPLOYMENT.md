# StudyShelf deployment

## Live services

| Part | Host | Status | URL |
|---|---|---|---|
| Backend (`api/`) | Render Web Service | Live | https://studyshelf-p155.onrender.com |
| Database | Hosted PostgreSQL (provider not recorded) | Live | Private |
| Frontend (`client/`) | Vercel | Live | https://studyshelf-delta.vercel.app |

## Backend (`api/`) — Render

### Database

The deployed API uses a hosted PostgreSQL database. Set `DATABASE_URL` in the Render service's environment to its connection string, then apply the committed Prisma migrations from `api/`:

```bash
npx prisma migrate deploy
```

### Service configuration

| Setting | Value |
|---|---|
| Root Directory | `api` |
| Runtime | Node |
| Branch | `main` |
| Build Command | `npm install --include=dev && npm run build` |
| Start Command | `npm run start:prod` |
| Instance Type | Free |

The `build` script runs `prisma generate && nest build`; the generated Prisma client is produced during deployment.

### Environment variables

| Key | Purpose |
|---|---|
| `DATABASE_URL` | Hosted PostgreSQL connection string |
| `JWT_SECRET` | Private secret used to sign login tokens |
| `NODE_VERSION` | Node.js runtime version (`26.14.0`) |
| `CLIENT_URL` | Frontend origin allowed by the API's CORS configuration: `https://studyshelf-delta.vercel.app` |

Configure these values in Render's environment settings. Do not commit credentials. For local development, see `api/.env.example`.

### Verify the API

- `GET /` returns `Hello World!`.
- `GET /resources` returns the available resources (an empty list for a new database).

## Frontend (`client/`) — Vercel

The Vercel project is deployed from the repository's `client/` directory. Configure the project with:

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Framework preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment variable | `VITE_API_URL=https://studyshelf-p155.onrender.com` |

The `client/vercel.json` rewrite sends application routes to `index.html` so client-side routing works on direct navigation and refresh.

## Issues resolved

| Problem | Cause | Resolution |
|---|---|---|
| Local production run failed with `Cannot find module dist/app.module.js` | Incomplete or stale build output | Removed generated `dist` and `*.tsbuildinfo` files, disabled TypeScript incremental output, and rebuilt |
| The deployed server could not connect to the local database | `localhost` on Render refers to the Render instance | Configured the API to use a hosted PostgreSQL database |
| Render reported `Missing script: "build"` | The service was building from the wrong directory | Set the service root directory to `api` |
| Render reported `Cannot find module '@nestjs/jwt'` | The dependency was missing from `api/package.json` | Added `@nestjs/jwt` to the API dependencies |

No separate frontend deployment issue is recorded.
