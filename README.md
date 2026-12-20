# Bug Autopsy Journal

A full-stack MERN application for recording software bugs and how they were fixed, so developers can search their own history instead of solving the same bug twice.

**Technical assessment submission: Software Developer Intern, Frigga Cloud**

**Contents:** [Description](#1-project-description) · [Features](#2-features-and-functionality) · [Technologies](#3-technologies-used) · [Architecture](#4-application-architecture) · [Setup](#5-setup-and-installation) · [Run](#6-running-the-application) · [Screenshots](#7-screenshots) · [Code0 experience](#8-ai-development-experience-code0) · [Testing](#9-testing-and-debugging) · [Limitations](#10-known-limitations)

---

## 1. Project description

**Problem:** Developers fix the same bugs again and again because they never write down what went wrong and how they fixed it.

**Solution:** Bug Autopsy Journal is a personal log of bug "autopsies". Each entry records the symptom, the root cause, the fix, a severity, and tags. Entries can be searched and filtered later, and a statistics page shows which kinds of bugs come up most often.

**Target user:** any developer or student who wants a searchable record of their debugging history.

## 2. Features and functionality

**User workflows**

1. Log a bug after fixing it (add entry).
2. Find an old bug when a similar problem appears (search, tag filter, severity filter).
3. Correct or improve an entry (edit) or remove it (delete, with confirmation).
4. Review patterns (statistics page).

**Functionality**

- Create, view, edit, and delete bug entries
- Fields: title, symptom, root cause, fix, severity, tags, timestamps
- Up to 5 tags per entry, automatically trimmed, lowercased, and checked for duplicates
- Keyword search across title, symptom, root cause, and fix
- Filters by tag and by severity
- Statistics: total entries, count per severity, count per tag
- Server-side validation with clear messages shown on the form
- Loading, error, and empty states on every page

**Validation rules**

| Field | Rule |
|---|---|
| title | required, 3 to 100 characters |
| symptom, rootCause, fix | required |
| tags | up to 5, trimmed and lowercased, empty tags dropped, no duplicates |
| severity | `low`, `medium`, or `high` (default `medium`) |

## 3. Technologies used

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router, Vite, plain CSS |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose |
| Testing | Node's built-in test runner, manual API and browser testing |
| Tools | Git, GitHub, Postman, VS Code with the Code0 extension |

## 4. Application architecture

A React client calls an Express REST API, which reads and writes MongoDB through Mongoose.

```
Browser (React + Vite)  -->  Express REST API  -->  MongoDB (Mongoose)
```

```
bug-autopsy-journal/
├── server/
│   ├── src/
│   │   ├── config/db.js              # MongoDB connection
│   │   ├── models/
│   │   │   ├── Bug.js                # Mongoose schema and validation
│   │   │   └── bugValidation.js      # Tag normalizing and validation helpers
│   │   ├── controllers/bugController.js
│   │   ├── routes/bugRoutes.js
│   │   ├── middleware/
│   │   │   ├── asyncHandler.js       # Forwards async errors to the error handler
│   │   │   └── errorHandler.js       # 404 and error responses (no stack traces)
│   │   ├── utils/search.js           # Escapes user text before building a regex
│   │   ├── app.js                    # Express app
│   │   └── server.js                 # Starts the server after the DB connects
│   └── test/bugValidation.test.js
├── client/
│   └── src/
│       ├── api/bugs.js               # All calls to the server
│       ├── components/               # BugCard, BugForm
│       ├── pages/                    # BugsPage, BugFormPage, StatsPage
│       ├── App.jsx
│       └── main.jsx
└── docs/screenshots/
```

**Backend:** routes define endpoints, controllers handle requests and responses, the model owns the data rules, and middleware handles async errors, unknown routes, and error responses.

**Frontend:** pages fetch data through the `api` folder and render reusable components.

**API endpoints** (base URL `http://localhost:5000/api`)

| Method | Endpoint | Description | Success | Common errors |
|---|---|---|---|---|
| GET | `/bugs` | List bugs; optional `q`, `tag`, `severity` | 200 | 400 invalid severity or repeated query params |
| GET | `/bugs/stats` | Total, counts by severity and tag | 200 | 500 |
| GET | `/bugs/:id` | Get one bug | 200 | 400 malformed ID, 404 not found |
| POST | `/bugs` | Create a bug | 201 | 400 validation failed |
| PATCH | `/bugs/:id` | Update a bug | 200 | 400 invalid ID or data, 404 not found |
| DELETE | `/bugs/:id` | Delete a bug | 204 | 400 malformed ID, 404 not found |

Example: `GET /api/bugs?q=cors&tag=express&severity=high`

Errors use one consistent shape and never expose stack traces:

```json
{ "message": "Bug validation failed: tags: A bug can have at most 5 tags.", "errors": ["A bug can have at most 5 tags."] }
```

## 5. Setup and installation

**Prerequisites:** Node.js (LTS), npm, Git, and either local MongoDB or a MongoDB Atlas connection string.

**1. Clone the repository**

```bash
git clone https://github.com/anujwagh09/bug-autopsy-journal.git
cd bug-autopsy-journal
```

**2. Backend**

```bash
cd server
npm install
```

Create the environment file (on Windows PowerShell use `copy` instead of `cp`):

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bug-autopsy-journal
```

For MongoDB Atlas, put your Atlas connection string in `MONGODB_URI`. The `.env` file is git-ignored and must never be committed.

**3. Frontend** (in a second terminal)

```bash
cd client
npm install
cp .env.example .env
```

`client/.env` should contain:

```env
VITE_API_URL=http://localhost:5000/api
```

## 6. Running the application

**Terminal 1: backend**

```bash
cd server
npm run dev
```

Expected output: `Connected to MongoDB.` and `Bug Autopsy Journal API listening on port 5000.`

**Terminal 2: frontend**

```bash
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

| Command | Folder | Purpose |
|---|---|---|
| `npm start` | `server` | Run the API without auto-restart |
| `npm run dev` | `server` / `client` | Development mode |
| `npm test` | `server` | Run unit tests |
| `npm run check` | `server` | Syntax-check the main server files |
| `npm run build` | `client` | Production build |

## 7. Screenshots

### Bug entries
![Bug entries](docs/screenshots/01-bug-list.png)

### Add a bug entry
![Add bug](docs/screenshots/02-add-bug.png)

### Validation error (maximum 5 tags)
![Validation error](docs/screenshots/04-validation-error.png)

### Filtering by tag
![Tag filter](docs/screenshots/05-tag-filter.png)

### Statistics
![Statistics](docs/screenshots/03-stats.png)

## 8. AI development experience (Code0)

I used the **Code0 VS Code extension** for planning and for generating first versions of the backend and frontend. In my environment Code0 could not launch npm commands, so I ran every test, build, and API request myself and checked its output against the real behaviour of the app. Below are four specific tasks.

### Task 1: Project planning

- **Asked:** a folder structure, schema, routes, and build order for the app, without writing code yet.
- **How it helped:** it produced a clean structure, a schema with validation rules, a route table with status codes, and a five-task implementation plan.
- **What I verified myself:** I compared the plan with my requirements, kept the scope small (no authentication, no pagination), and reviewed the commands it asked permission to run before approving.
- **Outcome:** an approved plan that I executed one task at a time.

### Task 2: Server foundation and Bug model

- **Asked:** the Express setup, MongoDB connection, Bug schema, and tag validation tests.
- **How it helped:** it generated the model, database config, validation helpers, and first unit tests.
- **What I verified myself:** I ran `npm test` and `npm run check`, confirmed the server fails with a clear message when `MONGODB_URI` is missing and connects when it is set, and probed the model with bad data (6 tags, duplicate tags, invalid severity, short title).
- **Found:** a tag made only of spaces was accepted.
- **Outcome:** I changed `normalizeTags` to drop empty tags and added a test. All 5 unit tests pass.

### Task 3: CRUD API, search, filters, and statistics

- **Asked:** the routes with specific rules: `/stats` defined before `/:id`, escaped search text, 400 for malformed IDs and 404 for missing bugs, `runValidators` on updates, and safe error responses.
- **How it helped:** it wrote the app, routes, controller, and error middleware in one pass.
- **What I verified myself:** I tested every route manually, including bad IDs, empty bodies, special characters in search, repeated query parameters, update, and delete.
- **Found:** Express 4 does not forward errors thrown inside async handlers, so some bad requests crashed the server instead of returning a 400.
- **Outcome:** I added an `asyncHandler` wrapper for all routes and a check that query parameters are single strings. Every bad request now returns a clean error and the server stays up.

### Task 4: React client

- **Asked:** a list page with search and filters, an add/edit form that shows server validation errors, and a stats page, all with loading, error, and empty states.
- **How it helped:** it generated the API layer, components, pages, and styling.
- **What I verified myself:** `npm run build` passed, but opening the app showed a blank page with `React is not defined` in the browser console.
- **Found:** `vite.config.js` was missing, so JSX was compiled without importing React. The build still succeeded, which hid the problem.
- **Outcome:** I added `vite.config.js` with the React plugin, then tested every screen in the browser.

## 9. Testing and debugging

- **Unit tests:** `npm test` in `server` runs 5 tests for tag normalizing and validation (trimming, lowercasing, empty tags, the 5-tag limit, duplicates, non-array input).
- **API testing:** every route was tested manually, including valid and invalid input, malformed and missing IDs, search with special characters such as `(` and `[`, repeated query parameters, update and delete behaviour, and the stats response.
- **Browser testing:** add, validation errors, search, tag and severity filters, edit, delete with confirmation, the stats page, and the error state when the server is stopped.
- **Bugs found and fixed:** empty tags accepted, server crash on async errors, blank page from the missing Vite config (details in section 8).

## 10. Known limitations

- No user authentication; it is built as a personal debugging journal
- No pagination for large collections
- Search sends a request on every change (no debounce)
- Automated tests cover the validation helpers only; API and UI flows were tested manually

---
