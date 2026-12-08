
# StudyShelf

A web app where students share useful learning resources, search them and keep a personal reading list.

**SDG 4: Quality Education.** Good study materials get lost in chats and bookmarks. StudyShelf keeps them in one searchable place.

## Live links
- App: https://studyshelf-delta.vercel.app
- API: https://studyshelf-p155.onrender.com

The API runs on a free plan, so the first request may be slow.

## Features
- Sign up and log in
- Share a resource with a title, link, topic and description
- Browse and search by title
- Save to a reading list, mark as read, remove
- **Advanced:** recommendations based on the topics you save most

## Tech stack
| Part | Tools |
|---|---|
| Frontend | React, TypeScript, Vite, React Router |
| Backend | NestJS, TypeScript, Prisma, JWT |
| Database | PostgreSQL |
| Testing | Vitest, Supertest |
| Hosting | Vercel, Render |

## Setup
You need Node.js and PostgreSQL.

```bash
git clone https://github.com/smllborne/studyshelf.git
cd studyshelf/api
npm install
cp .env.example .env     # then fill in the values
npx prisma migrate dev
npx prisma generate
npm run start:dev
```

In a second terminal:

```bash
cd studyshelf/client
npm install
echo "VITE_API_URL=http://localhost:3000" > .env
npm run dev
```

## Tests
Run inside `api/`:

```bash
npm run test
npm run test:e2e
```

## Screenshots
![Login](screenshots/login.png)
![Browse](screenshots/browse.png)
![Add resource](screenshots/add.png)
![My reading list](screenshots/my-list.png)

## Future improvements
- Separate test database
- Secure cookies for login tokens
- Edit and delete your own resources