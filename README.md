# StudyShelf

StudyShelf is a web app where students share useful learning resources, search for materials, and manage a personal reading list.

**SDG 4: Quality Education.** StudyShelf helps students keep useful study materials organized instead of losing them in chats and bookmarks.

## Live application

- Frontend: [https://studyshelf-delta.vercel.app](https://studyshelf-delta.vercel.app)
- API: [https://studyshelf-p155.onrender.com](https://studyshelf-p155.onrender.com)

The API is hosted on a free plan, so its first request after a period of inactivity may take longer.

## Features

- Create an account and log in
- Share resources with a title, URL, topic, and description
- Browse resources and search by title
- Save resources to a personal reading list, mark them as read, or remove them
- Get recommendations based on the topics you save most

## Tech stack

| Part | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, React Router |
| Backend | NestJS, TypeScript, Prisma, JWT |
| Database | PostgreSQL |
| Testing | Vitest, Supertest |
| Hosting | Vercel (frontend), Render (API) |

## Screenshots

![StudyShelf browse page empty state](screenshots/Screenshot%20From%202026-12-09%2000-19-44.png)
![StudyShelf add resource form](screenshots/Screenshot%20From%202026-12-09%2000-27-24.png)
![StudyShelf browse page with resources](screenshots/Screenshot%20From%202026-12-09%2000-32-00.png)
![StudyShelf reading list and recommendations](screenshots/Screenshot%20From%202026-12-09%2000-32-07.png)

## Local setup

Requirements: Node.js, npm, and a PostgreSQL database.

Clone the repository and configure the API:

```bash
git clone https://github.com/smllborne/studyshelf.git
cd studyshelf/api
npm install
cp .env.example .env
```

Edit `api/.env` and set `DATABASE_URL` to your PostgreSQL connection string, `JWT_SECRET` to a private signing secret, and `CLIENT_URL` to `http://localhost:5173` for local development. Then run the API:

```bash
npx prisma migrate dev
npx prisma generate
npm run start:dev
```

From the repository root in a second terminal, configure and start the frontend:

```bash
cd studyshelf/client
npm install
printf 'VITE_API_URL=http://localhost:3000\n' > .env
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Tests

Run from `api/` after configuring the API environment and database:

```bash
cd studyshelf/api
npm test
npm run test:e2e
```

The unit tests cover authentication, reading-list ownership, and recommendation ranking. The end-to-end study flow covers protected access, registration, login, resource creation, and saving a resource.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for the frontend and API hosting configuration, deployment steps, and known issues.

## Contributions

See [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for the contributor record.
