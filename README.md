
# Campus Event Registration System

A full stack campus event management and student registration application built with React, Express, MongoDB, and Mongoose.

## Folder structure

```text
frontend/
backend/
README.md
```

## Backend setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set `MONGODB_URI` in `backend/.env` to a MongoDB connection string with the `CampusEventDB` database name.
Make sure your local MongoDB server is running before starting the backend. On Windows, create the file with `Copy-Item .env.example .env` from the `backend` folder.

## Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` to the backend API URL.

## API endpoints

- `POST /api/events`
- `GET /api/events`
- `DELETE /api/events/:id`
- `POST /api/registrations`
- `GET /api/registrations`