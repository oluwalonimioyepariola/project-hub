# ProjectHub

ProjectHub is a web-based project management application for small teams. It provides an organisation workspace with projects, a Kanban board, issue tracking, team membership and in-app collaboration.

This repository contains our MSc Software Engineering group project. We extended an existing open-source application with new features, automated tests and a continuous integration pipeline.

- Group repository: <https://github.com/oluwalonimioyepariola/project-hub>
- Original project: <https://github.com/zachloh/project-management-app>

## Contents

- [Original project and our enhancements](#original-project-and-our-enhancements)
- [Features](#features)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment configuration](#environment-configuration)
- [Database setup](#database-setup)
- [Running the application](#running-the-application)
- [Testing](#testing)
- [Continuous integration](#continuous-integration)
- [Screenshots](#screenshots)
- [Troubleshooting](#troubleshooting)
- [Licence and acknowledgements](#licence-and-acknowledgements)

## Original project and our enhancements

ProjectHub is based on [zachloh/project-management-app](https://github.com/zachloh/project-management-app), a Jira-inspired project management app written in TypeScript with React, React Query, Mantine, Express and MongoDB. The original application gave us the core layout, authentication, organisations, projects, the Kanban board and the dashboards.

Our group added:

- Configurable board columns, column reordering and a sortable list view.
- Issue comments, in-app notifications and file attachments.
- Issue export (CSV and JSON) and import from Jira CSV exports.
- Team invitations by email, organisation and project member management.
- Password reset by email and rate limiting on login, reset and invitation requests.
- Overview dashboard additions (summary statistics and "my issues").
- Client unit and component tests, server unit tests, API integration tests and Playwright end-to-end tests.
- A GitHub Actions workflow that runs linting, type checks, all test suites and the production builds.

## Features

### Features from the original application

- Register, log in and log out with JWT-based authentication.
- Create an organisation and edit the user profile.
- Create, edit and delete projects (business, marketing or software category).
- Create, edit and delete issues of type task, story or bug, with priority, assignee and due date.
- Drag issues within and between columns to change their order and status.
- Filter issues by title or assignee, and search issues across all projects.
- Overview dashboard and per-project dashboard with charts and project history (issue create, update and delete events).
- Admin settings to change a member's role: admin, project manager or member.
- "Quick Demo" account populated with generated sample data.

### Features added by our group

**Board and issues**

- Add, rename and delete board columns. When a column is deleted, its issues are moved to another column.
- Reorder columns by drag and drop. The order is saved per project.
- List view of issues with sortable columns (for example priority, due date and status), combined with search.
- Sortable project and member tables.

**Collaboration**

- Comments on issues, which can be edited and deleted.
- In-app notifications, with an unread count in the header, when a user is assigned an issue, when someone comments on their issue and when an issue's status changes. Notifications can be marked as read individually or all at once.
- File attachments on issues. Uploads are checked against an allowed list of types (PDF, images, text, Markdown, CSV and others). The declared MIME type and the file content signature must match, and size and per-issue count limits apply.

**Import and export**

- Export a project's issues as CSV or JSON.
- Import issues from a Jira CSV export, with a preview, field mapping and validation before import.

**Team and account management**

- Admins can invite people by email. Invitations carry a role, expire after a configurable time and can be revoked. Invited users activate their account through the invitation link.
- Admins can add and remove organisation members and change their roles. Project members can be managed from the project management page.
- Pages and API endpoints are restricted by role.
- Password reset through an emailed, time-limited link.
- In-memory rate limiting for login attempts, password reset requests and invitation lookups.

**Email delivery**

- Emails (password reset and invitations) go through a configurable provider: `smtp`, `dev` (writes emails to a local folder for development and testing) or `disabled`.

**Reliability**

- `GET /api/health` readiness endpoint, used by the end-to-end tests.
- When a `mongodb+srv` DNS lookup fails, the server falls back to public DNS and then DNS-over-HTTPS.

## Technology stack

| Area             | Technologies                                                       |
| ---------------- | ------------------------------------------------------------------ |
| Frontend         | React 18, TypeScript, Create React App (react-scripts 5)           |
| UI components    | Mantine 5, Tabler icons                                            |
| Data fetching    | TanStack React Query 4, Axios                                      |
| Drag and drop    | react-beautiful-dnd                                                |
| Charts           | Chart.js, react-chartjs-2                                          |
| Backend          | Node.js, Express 4, TypeScript                                     |
| Database         | MongoDB with Mongoose 6                                            |
| Authentication   | Passport.js (JWT strategy), jsonwebtoken, bcryptjs                 |
| Validation       | Zod (client and server)                                            |
| File uploads     | Multer, with local disk storage                                    |
| Email            | Nodemailer                                                         |
| Security headers | Helmet, CORS                                                       |
| Testing          | Jest and React Testing Library (client), Node.js test runner (server), Playwright (end-to-end) |
| Linting          | ESLint (Airbnb configuration with TypeScript)                      |
| CI               | GitHub Actions                                                     |

## Project structure

```text
project-hub/
├── .github/workflows/ci.yml    # GitHub Actions pipeline
├── client/                     # React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/                # React Query hooks and API calls
│   │   ├── components/         # Shared UI components
│   │   ├── features/           # Feature modules (auth, kanban-board, notifications, jira-import, ...)
│   │   ├── hooks/
│   │   ├── routes/             # Application routes
│   │   ├── test-utils/         # Test render helpers and fixtures
│   │   └── utils/
│   ├── .env.example
│   └── package.json
├── server/                     # Express API
│   ├── scripts/
│   │   └── run-integration-tests.js
│   ├── src/
│   │   ├── config/             # Environment, database and upload settings
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/             # Mongoose models
│   │   ├── routes/
│   │   ├── services/email/     # Email providers
│   │   ├── storage/            # Attachment storage
│   │   ├── tests/              # Unit and integration tests
│   │   ├── utils/
│   │   ├── app.ts              # Express app factory
│   │   └── index.ts            # Server entry point
│   ├── .env.example
│   └── package.json
├── e2e/                        # Playwright end-to-end tests
│   ├── fixtures/
│   ├── scripts/start-backend.js
│   ├── tests/
│   ├── playwright.config.ts
│   └── package.json
├── docs/screenshots/
└── README.md
```

## Prerequisites

- **Node.js 22** and npm. CI uses Node.js 22.
- **MongoDB**: either a MongoDB Atlas cluster or a local MongoDB server for running the app. The integration and end-to-end tests need a local `mongod` binary (MongoDB 7 is used in CI), or a local test database URI.
- **Git**.

## Installation

```bash
git clone https://github.com/oluwalonimioyepariola/project-hub.git
cd project-hub

npm ci --prefix server
npm ci --prefix client
npm ci --prefix e2e    # only needed for end-to-end tests
```

## Environment configuration

Both apps read settings from a `.env` file. Templates are provided. Never commit a real `.env` file; the root `.gitignore` excludes them.

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### Server (`server/.env`)

| Variable | Purpose |
| -------- | ------- |
| `PORT` | API port. The template uses `5001`. If unset, the server uses `3000`, which clashes with the React dev server. |
| `MONGO_URI` | MongoDB connection string. |
| `ORIGIN` | Allowed CORS origin, the client URL, for example `http://localhost:3000`. |
| `ACCESS_TOKEN_SECRET` | Secret used to sign JWTs. Use a long random string. |
| `TOKEN_EXPIRE_TIME` | JWT lifetime, for example `7d`. |
| `DEMO_PASSWORD` | bcrypt hash used as the password of generated demo users. |
| `CLIENT_URL` | Public client URL used in emailed links. Defaults to `ORIGIN`. |
| `EMAIL_PROVIDER` | `dev`, `smtp` or `disabled`. `dev` writes emails to `DEV_MAIL_DIR` (default `.dev-mail`). |
| `SMTP_*`, `EMAIL_FROM` | SMTP settings when `EMAIL_PROVIDER=smtp`. |
| `UPLOAD_DIR`, `MAX_UPLOAD_SIZE_MB`, `MAX_ATTACHMENTS_PER_ISSUE`, `MAX_IMPORT_SIZE_MB` | Attachment and import limits. |
| Rate-limit and token-lifetime variables | See the comments in `server/.env.example`. |

To generate a secret and a `DEMO_PASSWORD` hash:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
cd server && node -e "console.log(require('bcryptjs').hashSync('choose-a-demo-password', 10))"
```

### Client (`client/.env`)

| Variable | Purpose |
| -------- | ------- |
| `REACT_APP_API_URL` | API base URL, for example `http://localhost:5001/api`. Required. |
| `REACT_APP_MAX_UPLOAD_SIZE_MB` | Optional client-side attachment size check (default 10). |
| `REACT_APP_VERCEL_ANALYTICS_ID` | Optional. Web Vitals reporting is skipped when empty. |

`REACT_APP_*` values are built into the browser bundle, so they must not contain secrets.

## Database setup

ProjectHub stores users, organisations, projects (including board columns), issues, project history, comments, notifications, attachment metadata and invitations in MongoDB through Mongoose. Collections and indexes are created by Mongoose on first use. There are no migration or seed scripts.

Choose one option:

- **MongoDB Atlas**: create a cluster and a database user, allow your IP address, and set `MONGO_URI` to the `mongodb+srv://...` connection string.
- **Local MongoDB**: start `mongod` and set `MONGO_URI=mongodb://127.0.0.1:27017/projecthub`.

To get sample data, use the "Quick Demo" option on the login page. It creates a demo account with generated projects and issues.

## Running the application

Start the backend and the frontend in two terminals.

### Backend

```bash
cd server
npm run dev      # development: compiles TypeScript in watch mode and restarts with nodemon
# or
npm start        # builds once (prestart) and runs build/index.js
```

The API listens on `http://localhost:5001` when `PORT=5001`. `GET /api/health` should return `{"status":"ok"}`.

### Frontend

```bash
cd client
npm start        # development server at http://localhost:3000
npm run build    # production build in client/build
```

## Testing

All test suites use isolated test data. The server integration and end-to-end tests refuse to run unless the database is local and its name contains `test`. They never use the database in `server/.env`.

### Client unit and component tests

```bash
cd client
npm test -- --watchAll=false
```

Jest and React Testing Library tests cover sorting, due dates, columns, project statistics, comments, attachments, notifications, export/import, Jira import, invitations, member management and password reset.

### Server unit and API integration tests

```bash
cd server
npm run test:unit          # validation and helper logic
npm run test:integration   # HTTP API tests with a real MongoDB
npm test                   # both
```

`test:integration` starts a temporary local `mongod` with its own data directory and deletes it afterwards. To use an existing local server instead:

```bash
TEST_MONGO_URI=mongodb://127.0.0.1:27017/projecthub_test npm run test:integration
```

The integration tests cover authentication, issues, columns, comments and notifications, attachments, import/export, invitations and member management.

### End-to-end tests (Playwright)

```bash
npm run build --prefix server
cd e2e
npx playwright install chromium    # first time only
npm test                           # or: npm run test:headed
```

Playwright starts the API on port 3299 (temporary MongoDB, `dev` email outbox) and the React client on port 3300. It then runs browser journeys: sign-in, issue creation and editing, drag and drop with column reordering, sorting, comments with notifications, attachments, CSV export, Jira import, password reset, invitations and role-based access. Set `E2E_MONGO_URI` to use an existing local test database instead of a temporary `mongod`.

### Linting and type checks

```bash
cd client && npm run lint && npx tsc --noEmit -p .
cd server && npm run lint && npx tsc --noEmit
```

## Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request using Node.js 22:

1. **Client**: install, lint, type check, unit and component tests, production build.
2. **Server**: install, lint, type check, build, unit tests, API integration tests against a MongoDB 7 service container.
3. **End-to-end**: runs after the first two jobs pass. Installs all three packages, builds the server, installs Chromium and runs Playwright. The Playwright report is uploaded as an artifact if the job fails.

## Screenshots

| Login | Overview dashboard |
| ----- | ------------------ |
| ![Login](docs/screenshots/login.png) | ![Overview dashboard](docs/screenshots/overview-dashboard.png) |

| Kanban board | Issue details and comments |
| ------------ | -------------------------- |
| ![Kanban board](docs/screenshots/kanban-board.png) | ![Issue details](docs/screenshots/issue-details.png) |

| Project dashboard | Project management |
| ----------------- | ------------------ |
| ![Project dashboard](docs/screenshots/project-dashboard.png) | ![Project management](docs/screenshots/project-management.png) |

| Admin settings | Notifications | Jira import |
| -------------- | ------------- | ----------- |
| ![Admin settings](docs/screenshots/admin-settings.png) | ![Notifications](docs/screenshots/notifications.png) | ![Jira import](docs/screenshots/jira-import.png) |

## Troubleshooting

| Problem | What to check |
| ------- | ------------- |
| Client shows network errors or CORS errors | `REACT_APP_API_URL` must point at the running API and include `/api`. `ORIGIN` in `server/.env` must match the client URL exactly. Restart `npm start` after changing `client/.env`. |
| Backend and frontend both try to use port 3000 | Set `PORT=5001` (or another free port) in `server/.env`. |
| `querySrv` / DNS errors connecting to Atlas | The server retries with public DNS and DNS-over-HTTPS automatically. Also check that your IP address is allowed in Atlas network access. |
| Login is rejected with "too many attempts" | Rate limits are held in memory. Wait for the window to pass or restart the server. Limits are configurable in `server/.env`. |
| Password reset or invitation emails do not arrive | With `EMAIL_PROVIDER=dev`, emails are saved as files in `server/.dev-mail` instead of being sent. Use `smtp` with valid `SMTP_*` settings to send real email. |
| Integration tests fail with `Could not start mongod` or `mongod did not start in time` | Install MongoDB so `mongod` is on your `PATH` (or set `MONGOD_BIN`), or start a local server and set `TEST_MONGO_URI` to a database whose name contains `test`. |
| End-to-end tests cannot start the API | Run `npm run build --prefix server` first, and make sure ports 3299 and 3300 are free. |
| Playwright reports a missing browser | Run `npx playwright install chromium` in the `e2e` folder. |

## Licence and acknowledgements

- ProjectHub is based on [zachloh/project-management-app](https://github.com/zachloh/project-management-app) by its original author. We kept the original project's structure and core features and built our enhancements on top of them. The original repository's commit history is preserved in this repository.
- **Licence status:** the original repository does not include a `LICENSE` file or licence text. The only licence indication is the `"license": "ISC"` field in `server/package.json`. That field comes from the original author's initial boilerplate commit and is npm's default value. The client package declares no licence. Because the licence status of the original code is not clearly stated, this repository does not add a licence of its own. Reuse of the original code is acknowledged here for academic coursework. Contact the original author before any other reuse.
- Third-party packages are used under their own licences, as listed in each package's `node_modules` entry and in the `package-lock.json` files.
