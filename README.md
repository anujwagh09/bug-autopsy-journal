# Bug Autopsy Journal

A full-stack web application for recording, organizing, and revisiting software bugs and their solutions.

## About the Project

Developers often encounter similar bugs repeatedly. Bug Autopsy Journal helps developers document what went wrong, identify the root cause, record the fix, and organize debugging experiences for future reference.

Each entry captures the symptom, root cause, solution, severity, and relevant tags.

## Features

- **Bug Management:** Create, view, update, and delete bug entries.
- **Detailed Documentation:** Record title, symptom, root cause, and fix.
- **Severity Classification:** Categorize bugs as Low, Medium, or High.
- **Tag Management:** Organize bugs using up to five tags per entry.
- **Search:** Search bug entries using keywords.
- **Filtering:** Filter entries by tag and severity.
- **Statistics Dashboard:** View total bug entries and breakdowns by severity and tag.
- **Validation:** Server-side validation and meaningful error responses.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Frontend tooling | Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API communication | REST API |

## Project Architecture

The application follows a client-server architecture.

### Backend

The backend is organized into separate responsibilities:

- Routes: Define API endpoints.
- Controllers: Handle incoming requests and responses.
- Models: Define the MongoDB document structure.
- Middleware: Handle asynchronous errors and other request processing.

### Frontend

The frontend is organized into:

- Pages: Bug list, bug form, and statistics.
- Components: Reusable bug cards and forms.
- API layer: Centralized communication with the backend.
- Styles: Application styling using CSS.

## Screenshots

### Bug Entries
View, search, and filter recorded bugs.

![Bug Entries](D:\SEM 01 ENGG\Project\bug-autopsy-journal\docs\screenshots\Screenshot 2026-12-19 171140.png)

### Add Bug Entry
Record the symptom, root cause, fix, severity, and tags.

![Add Bug](D:\SEM 01 ENGG\Project\bug-autopsy-journal\docs\screenshots\Screenshot 2026-12-19 171153.png)

### Statistics Dashboard
View bug counts grouped by severity and tags.

![Statistics](D:\SEM 01 ENGG\Project\bug-autopsy-journal\docs\screenshots\Screenshot 2026-12-19 171357.png)

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas connection
- Git

### 1. Clone the repository

```bash
git clone https://github.com/anujwagh09/bug-autopsy-journal.git
cd bug-autopsy-journal
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure your MongoDB connection:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the application

Visit:

http://localhost:5173

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/bugs` | Retrieve bug entries |
| POST | `/bugs` | Create a bug entry |
| GET | `/bugs/:id` | Retrieve a specific bug |
| PATCH | `/bugs/:id` | Update a bug entry |
| DELETE | `/bugs/:id` | Delete a bug entry |
| GET | `/bugs/stats` | Retrieve bug statistics |

The bug listing endpoint supports keyword search and tag/severity filtering.

## Testing

The application was checked through backend API testing and frontend browser testing.

Testing areas include:

- Creating and retrieving bug entries.
- Updating and deleting bug entries.
- Validating required fields.
- Testing tag limits.
- Searching and filtering bug entries.
- Checking statistics.
- Verifying frontend and backend communication.

Run the backend test suite from the server directory:

```bash
npm test
```

## Known Limitations

- No user authentication or role-based access control.
- No pagination for large bug collections.
- Search requests are sent as the search input changes.
- The application is designed as a personal debugging journal.

## AI-Assisted Development Experience

Code0 was used as a development assistant during project implementation.

The development process involved:

1. Planning the project structure, database model, API endpoints, and implementation sequence.
2. Building the backend foundation and reviewing tag validation.
3. Implementing CRUD operations, statistics, and error handling.
4. Building the React frontend, including forms, bug listing, search, filters, and statistics.
5. Independently checking the generated implementation, identifying configuration issues, and validating the application locally.

The generated code was reviewed and tested locally rather than relying only on the AI assistant's implementation claims.

## Future Improvements

- User authentication and personalized bug journals.
- Pagination and improved search performance.
- Bug categories and advanced filtering.
- Exporting debugging records.
- Deployment with a hosted database.

---

