# Bug Autopsy Journal

A full-stack MERN application for recording, organizing, and revisiting software bugs and how they were fixed.

> **Problem:** Developers fix the same bugs again and again because they never write down what went wrong and how they fixed it.
> **Solution:** Bug Autopsy Journal is a personal log of bug "autopsies": the symptom, the root cause, the fix, and tags, all searchable later.

## Features

- **Bug management:** create, view, edit, and delete bug entries
- **Structured notes:** title, symptom, root cause, and fix for every entry
- **Severity:** classify bugs as low, medium, or high
- **Tags:** up to five tags per entry, automatically trimmed, lowercased, and checked for duplicates
- **Search:** keyword search across title, symptom, root cause, and fix
- **Filters:** filter by tag and by severity
- **Statistics page:** total entries, counts per severity, and counts per tag
- **Validation and error handling:** server-side validation with clear messages; friendly loading, error, and empty states in the UI

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router, Vite, plain CSS |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose |
| Testing | Node's built-in test runner, manual API and browser testing |

## Application architecture

The app has a React client that talks to an Express REST API, which stores data in MongoDB.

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
└── client/
    └── src/
        ├── api/bugs.js               # All calls to the server
        ├── components/               # BugCard, BugForm
        ├── pages/                    # BugsPage, BugFormPage, StatsPage
        ├── App.jsx
        └── main.jsx
```

**Backend flow:** routes define the endpoints, controllers handle requests and responses, the model owns the data rules, and middleware handles async errors, unknown routes, and error responses.

**Frontend flow:** pages fetch data through the `api` folder and render reusable components.

### Validation rules

| Field | Rule |
|---|---|
| title | required, 3 to 100 characters |
| symptom, rootCause, fix | required |
| tags | up to 5, trimmed and lowercased, empty tags dropped, no duplicates |
| severity | `low`, `medium`, or `high` (default `medium`) |

## Screenshots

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

## Setup and installation

### Prerequisites

- Node.js (LTS) and npm
- MongoDB running locally, or a MongoDB Atlas connection string
- Git

### 1. Clone the repository

```bash
git clone https://github.com/anujwagh09/bug-autopsy-journal.git
cd bug-autopsy-journal
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file from the example:

```bash
# macOS / Linux
cp .env.example .env

# Windows PowerShell
copy .env.example .env
```

Then open `.env` and set your values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bug-autopsy-journal
```

If you use MongoDB Atlas, put your Atlas connection string in `MONGODB_URI`. Never commit your `.env` file.

### 3. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file from the example (use `copy` instead of `cp` on Windows PowerShell):

```bash
cp .env.example .env
```

It should contain:

```env
VITE_API_URL=http://localhost:5000/api
```

## Running the application

Start the backend (terminal 1):

```bash
cd server
npm run dev
```

You should see `Connected to MongoDB.` and `Bug Autopsy Journal API listening on port 5000.`

Start the frontend (terminal 2):

```bash
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

Other useful commands:

| Command | Where | What it does |
|---|---|---|
| `npm start` | `server` | Run the API without auto-restart |
| `npm test` | `server` | Run the unit tests |
| `npm run check` | `server` | Syntax-check the main server files |
| `npm run build` | `client` | Create a production build |

## API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success | Common errors |
|---|---|---|---|---|
| GET | `/bugs` | List bugs. Optional query params: `q`, `tag`, `severity` | 200 | 400 invalid severity or repeated query params |
| GET | `/bugs/stats` | Total bugs, counts by severity and tag | 200 | 500 |
| GET | `/bugs/:id` | Get one bug | 200 | 400 malformed ID, 404 not found |
| POST | `/bugs` | Create a bug | 201 | 400 validation failed |
| PATCH | `/bugs/:id` | Update a bug | 200 | 400 invalid ID or data, 404 not found |
| DELETE | `/bugs/:id` | Delete a bug | 204 | 400 malformed ID, 404 not found |

Example: `GET /api/bugs?q=cors&tag=express&severity=high`

Error responses use a consistent shape and never expose stack traces:

```json
{ "message": "Bug validation failed: tags: A bug can have at most 5 tags.", "errors": ["A bug can have at most 5 tags."] }
```

## Testing

- **Unit tests:** `npm test` in `server` runs 5 tests covering tag normalizing and validation (trimming, lowercasing, empty tags, the 5-tag limit, duplicates, non-array input).
- **Manual API testing:** every route was tested, including valid and invalid input, malformed and missing IDs, search with special characters such as `(` and `[`, repeated query parameters, update and delete behavior, and the stats response.
- **Browser testing:** all screens were tested end to end: add, validation errors, search, tag and severity filters, edit, delete with confirmation, the stats page, and the error state when the server is stopped.

## Known limitations

- No user authentication; it is designed as a personal debugging journal
- No pagination for large collections
- The search box sends a request on every change (no debounce)
- Automated tests cover the validation helpers only; API and UI flows were tested manually

## AI development experience (Code0)

I used the Code0 VS Code extension for planning and for generating first versions of the backend and frontend. In my environment Code0 could not launch npm commands, so I ran every test, build, and API request myself and checked its output against the actual code.

### 1. Project planning
- **Asked:** a folder structure, schema, routes, and build order for the app.
- **How it helped:** it produced a clean structure, a schema with validation rules, a route table with status codes, and a five-task implementation plan.
- **Verified:** I compared it with my requirements, kept the scope small (no authentication, no pagination), and reviewed the commands it was allowed to run before approving the plan.
- **Outcome:** an approved plan that I executed one task at a time.

### 2. Server foundation and Bug model
- **Asked:** the Express setup, MongoDB connection, Bug schema, and tag validation tests.
- **How it helped:** it generated the model, the database config, and the first tests.
- **Verified:** I ran `npm test` and `npm run check` myself and probed the model with bad data (6 tags, duplicate tags, invalid severity, short title).
- **Found:** a tag made only of spaces was accepted.
- **Outcome:** I changed `normalizeTags` to drop empty tags and added a test for it.

### 3. CRUD API, search, filters, and stats
- **Asked:** the routes, with specific rules: `/stats` defined before `/:id`, escaped search text, 400 for malformed IDs and 404 for missing bugs, `runValidators` on updates, and safe error responses.
- **How it helped:** it wrote the app, routes, controller, and error middleware in one pass.
- **Verified:** I tested every route manually, including bad IDs, empty bodies, and repeated query parameters.
- **Found:** Express 4 does not forward errors thrown inside async handlers, so some bad requests crashed the server instead of returning a 400.
- **Outcome:** I added an `asyncHandler` wrapper for all routes and a check that query parameters are single strings. All bad requests now return clean errors.

### 4. React client
- **Asked:** pages for the bug list, the add/edit form, and the stats page, with loading, error, and empty states and server validation errors shown on the form.
- **How it helped:** it generated the API layer, components, pages, and styling.
- **Verified:** `npm run build` passed, but the browser showed a blank page with `React is not defined` in the console.
- **Found:** `vite.config.js` was missing, so JSX was compiled without importing React.
- **Outcome:** I added `vite.config.js` with the React plugin and then tested every screen in the browser.

## Future improvements

- User authentication and personal journals
- Pagination and a debounced search
- Automated API tests
- Export of debugging records
- Deployment with a hosted database

---

