# MediCare Hospital Management System

React frontend (`.js` files, built with Vite), Node.js + Express backend, MongoDB database.

## What you need
- Node.js 20.19+ or 22.12+
- MongoDB, one of:
  - [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed on your computer, or
  - Docker: `docker compose up -d`, or
  - a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (put its connection string in `MONGODB_URI`)

## First run
Run these in the project folder:

```bash
npm run install:all     # install packages
npm run setup           # creates backend/.env with a random secret
```

Open `backend/.env` and set `ADMIN_EMAIL` and `ADMIN_PASSWORD` (8 or more characters). Then:

```bash
npm run seed            # creates the administrator and sample records
npm run dev             # starts backend and frontend
```

Open http://localhost:5173 and sign in with that email and password.

For an empty system without sample records, run `npm run create-admin` instead of `npm run seed`.

## Run as one server
```bash
npm run build
npm start               # app and API on http://localhost:5000
```

## Who can do what
| Action | Staff | Administrator |
|---|---|---|
| Add and edit patients and appointments | Yes | Yes |
| Edit bed status and assignment | Yes | Yes |
| Add beds; add and edit doctors | No | Yes |
| Delete records | No | Yes |
| Hospital details and staff accounts | No | Yes |

There is no public sign-up. Administrators create accounts in **Settings > Staff Accounts**.

## Rules the system enforces
- A doctor or patient cannot be booked twice at the same date and time (same start time).
- Only occupied beds have a patient, and a patient can only be in one bed.
- Patients and doctors with appointments cannot be deleted.

## Tests
With MongoDB running, `npm test` runs the API tests. They empty a separate `medicare_test` database.

## Folders
```
backend/   config, models, controllers, routes, middleware, scripts, tests
frontend/  src/pages, src/components, src/context, src/utils, src/styles
```

## Before using real patient data
This is a starting point, not a certified medical records system. At least:
- serve it over HTTPS and turn on MongoDB authentication and backups;
- add an audit log of who viewed or changed records;
- decide which roles may see which patient details (all signed-in staff see everything now);
- check your duties under Kenya's Data Protection Act, 2019.

Also not built yet: sending notifications, password reset by email, and paging for very large lists.
The sign-in token is kept in the browser's local storage.
