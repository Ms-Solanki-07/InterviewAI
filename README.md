# InterviewAI

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google-Gemini-4285F4?logo=googlegemini&logoColor=white)

InterviewAI is a full-stack interview preparation application that uses Google Gemini to turn a candidate's resume or profile description and a target job description into a personalized interview report.

The application helps candidates understand role fit, identify skill gaps, practice likely technical and behavioral questions, follow a day-wise preparation plan, and generate a tailored, ATS-friendly resume PDF.

## Table of Contents

- [Key Highlights](#key-highlights)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Usage Guide](#usage-guide)
- [API Documentation](#api-documentation)
- [Screenshots and Demo](#screenshots-and-demo)
- [Available Scripts](#available-scripts)
- [Data Models](#data-models)
- [Security and Configuration Notes](#security-and-configuration-notes)
- [Limitations](#limitations)

## Key Highlights

- Generates AI-powered interview reports from resume or profile text and job requirements.
- Calculates a job-match score from 0 to 100.
- Provides role-specific technical and behavioral interview questions with interview intent and model answers.
- Identifies skill gaps and their severity: low, medium, or high.
- Creates a day-wise preparation roadmap with focused tasks.
- Generates a tailored, professional resume as a downloadable PDF.
- Stores reports in MongoDB and separates reports by authenticated user.
- Uses JWT authentication stored in an HTTP cookie and maintains logged-out token blacklisting.

## Features

### Authentication

- User registration with username, email, and password.
- Password hashing with `bcryptjs`.
- Login with an email and password.
- JWT issuance with a one-day expiration.
- Protected application routes and API routes.
- Logout with JWT blacklisting and browser cookie removal.
- Current-user lookup through `/api/auth/get-me`.

### AI Interview Report Generation

- Accepts a target job description.
- Accepts a PDF resume up to 3 MB or a quick self-description.
- Extracts text from uploaded PDFs with `pdf-parse`.
- Sends the candidate and role information to Google Gemini.
- Returns structured JSON validated with Zod.
- Calculates a match score and target job title.
- Saves generated reports for the authenticated user.

### Interview Report Interface

- Lists recent generated reports with match scores and creation dates.
- Opens a report by interview ID.
- Displays technical questions in expandable cards.
- Displays behavioral questions in expandable cards.
- Shows the interviewer intention and model answer for each question.
- Presents a day-wise preparation roadmap.
- Displays a visual match-score indicator and skill-gap tags.
- Downloads a newly generated resume PDF.

### Resume PDF Generation

- Uses the stored resume text, self-description, and job description.
- Generates HTML-based resume content through Google Gemini.
- Converts the HTML to a one-page A4 PDF through Puppeteer.
- Downloads the PDF as `resume_<interviewReportId>.pdf`.

## Tech Stack

| Area | Technology | Purpose |
|---|---|---|
| Frontend | React 19 | Builds the user interface and client-side feature components |
| Routing | React Router 8 | Handles login, registration, protected routes, and report routes |
| Styling | Sass/SCSS | Styles the application and feature-specific interfaces |
| Build Tool | Vite 8 | Runs and builds the React development application |
| HTTP Client | Axios | Calls backend authentication and interview APIs |
| Backend | Node.js | Runs the server-side application |
| Web Framework | Express 5 | Provides REST API routes and middleware |
| Database | MongoDB | Stores users, reports, and blacklisted tokens |
| ODM | Mongoose 9 | Defines schemas and communicates with MongoDB |
| Authentication | JSON Web Token | Creates and verifies one-day session tokens |
| Password Security | bcryptjs | Hashes and compares user passwords |
| AI | Google Gemini via `@google/genai` | Generates structured reports and tailored resume HTML |
| Structured AI Output | Zod | Defines and validates AI response schemas |
| PDF Parsing | pdf-parse | Extracts text from uploaded resume PDFs |
| PDF Generation | Puppeteer | Converts generated resume HTML into PDF output |
| File Upload | Multer | Parses resume uploads in memory with a 3 MB size limit |
| CORS/Cookies | CORS and cookie-parser | Supports credentialed cross-origin requests and JWT cookies |

## Project Structure

```text
InterviewAI/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js             # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── auth.controller.js      # Registration, login, logout, and current user
│   │   │   └── interview.controller.js # Report and resume PDF operations
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js     # JWT verification and token blacklist check
│   │   │   └── file.middleware.js      # In-memory Multer configuration
│   │   ├── models/
│   │   │   ├── blacklist.model.js      # Logged-out JWT blacklist
│   │   │   ├── interviewReport.model.js # Interview report schema
│   │   │   └── user.model.js           # User schema
│   │   ├── routes/
│   │   │   ├── auth.routes.js          # Authentication endpoints
│   │   │   └── interview.routes.js      # Interview and resume endpoints
│   │   ├── services/
│   │   │   └── ai.service.js           # Gemini report and resume generation
│   │   └── app.js                      # Express middleware and route registration
│   ├── .env.sample                     # Backend environment template
│   ├── package.json
│   ├── package-lock.json
│   └── server.js                       # Server entry point
├── Frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── components/         # Protected route component
│   │   │   │   ├── hooks/              # Authentication context hook
│   │   │   │   ├── pages/              # Login and registration pages
│   │   │   │   └── services/           # Authentication API client
│   │   │   └── interview/
│   │   │       ├── hooks/              # Interview report hook
│   │   │       ├── pages/              # Home and report pages
│   │   │       ├── services/           # Interview API client
│   │   │       └── style/              # Feature-specific styles
│   │   ├── App.jsx                     # Application providers and router
│   │   ├── app.routes.jsx              # Frontend route definitions
│   │   ├── main.jsx                    # React entry point
│   │   └── style.scss                  # Global styles
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
└── README.md
```

## Prerequisites

- Node.js with npm
- A running MongoDB database or MongoDB Atlas connection
- A Google Gemini API key
- A Chromium-compatible environment supported by Puppeteer for PDF generation

No Node.js or npm version is explicitly pinned in the repository.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Ms-Solanki-07/InterviewAI.git
cd InterviewAI
```

### 2. Configure and start the backend

```bash
cd Backend
npm install
cp .env.sample .env
npm run dev
```

The backend loads `.env`, connects to MongoDB, and starts on `PORT` or port `3000` by default.

### 3. Configure and start the frontend

Open a second terminal:

```bash
cd Frontend
npm install
npm run dev
```

Vite serves the frontend locally, normally at `http://localhost:5173`.

The frontend is currently configured for a fixed backend URL of `http://localhost:3000` and a fixed CORS origin of `http://localhost:5173`.

## Environment Variables

Create `Backend/.env` using `Backend/.env.sample`:

```env
MONGO_URI=
PORT=3000
JWT_SECRET=
GOOGLE_GENAI_API_KEY=
```

| Variable | Required | Purpose |
|---|---:|---|
| `MONGO_URI` | Yes | MongoDB connection string used by Mongoose |
| `PORT` | No | Backend server port; defaults to `3000` |
| `JWT_SECRET` | Yes | Signs and verifies authentication JWTs |
| `GOOGLE_GENAI_API_KEY` | Yes | Authenticates requests to Google Gemini |

No environment variables are currently read by the frontend. The API URL and CORS origin are hardcoded for local development.

## Running the Application

Start MongoDB and run both terminals:

```bash
# Terminal 1
cd Backend
npm run dev
```

```bash
# Terminal 2
cd Frontend
npm run dev
```

Open `http://localhost:5173` in a browser.

## Usage Guide

1. Open the application and register with a username, email, and password.
2. Log in with the registered email and password.
3. Enter a target job description.
4. Upload a PDF resume or provide a quick self-description.
5. Generate the interview strategy.
6. Review the match score, skill gaps, technical questions, behavioral questions, and preparation roadmap.
7. Expand a question card to read the interviewer's intention and a model answer.
8. Download the tailored resume PDF from the report page.
9. Return to the dashboard to open previously generated reports.
10. Use logout to clear the session; the current JWT is added to the blacklist.

The upload endpoint currently expects multipart form data and accepts PDF files through the `resume` field. Multer limits uploaded files to 3 MB.

## API Documentation

The backend base URL is `http://localhost:3000`.

### Authentication

Authentication uses a JWT cookie named `token`. Protected routes read the cookie, reject blacklisted tokens, verify the JWT with `JWT_SECRET`, and expose the decoded user as `req.user`.

#### Register

```http
POST /api/auth/register
Content-Type: application/json
```

Request body:

```json
{
  "username": "example",
  "email": "user@example.com",
  "password": "password"
}
```

Success response: `201 Created`

```json
{
  "message": "User registerd successfully",
  "user": {
    "id": "MongoDBObjectId",
    "username": "example",
    "email": "user@example.com"
  }
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

Success response: `201 Created`

```json
{
  "message": "User logged in successfully",
  "user": {
    "id": "MongoDBObjectId",
    "username": "example",
    "email": "user@example.com"
  }
}
```

#### Logout

```http
GET /api/auth/logout
```

Adds the current token to the blacklist and clears the `token` cookie.

Success response: `200 OK`

```json
{
  "message": "User logged out successfully"
}
```

#### Get Current User

```http
GET /api/auth/get-me
```

Requires authentication.

Success response: `200 OK`

```json
{
  "message": "User Details fetched successfully",
  "user": {
    "id": "MongoDBObjectId",
    "username": "example",
    "email": "user@example.com"
  }
}
```

### Interview Reports

All interview routes require authentication.

#### Generate Interview Report

```http
POST /api/interview/
Content-Type: multipart/form-data
```

Form fields:

| Field | Type | Description |
|---|---|---|
| `jobDescription` | Text | Target role and job requirements |
| `selfDescription` | Text | Candidate profile, experience, and skills |
| `resume` | PDF file | Resume upload; maximum size is 3 MB |

Success response: `201 Created`

```json
{
  "message": "Interview Report generated successfully",
  "interviewReport": {
    "_id": "MongoDBObjectId",
    "title": "Generated job title",
    "matchScore": 85,
    "technicalQuestions": [
      {
        "question": "Question",
        "intention": "What the interviewer is testing",
        "answer": "Suggested answer approach"
      }
    ],
    "behavioralQuestions": [
      {
        "question": "Question",
        "intention": "What the interviewer is testing",
        "answer": "Suggested answer approach"
      }
    ],
    "skillGaps": [
      {
        "skill": "Skill name",
        "severity": "high"
      }
    ],
    "preparationPlan": [
      {
        "day": "1",
        "focus": "Preparation focus",
        "tasks": ["Task one", "Task two"]
      }
    ]
  }
}
```

#### Get All Interview Reports

```http
GET /api/interview/
```

Returns reports for the authenticated user, sorted by most recent first. Detailed report fields are excluded from this response.

Success response: `200 OK`

```json
{
  "message": "Interview reports fetched successfully",
  "interviewReports": [
    {
      "_id": "MongoDBObjectId",
      "title": "Generated job title",
      "matchScore": 85,
      "createdAt": "ISO-8601 timestamp",
      "updatedAt": "ISO-8601 timestamp"
    }
  ]
}
```

#### Get an Interview Report

```http
GET /api/interview/report/:interviewId
```

The report must belong to the authenticated user.

Success response: `200 OK`

```json
{
  "message": "Interview Report fetched successfully.",
  "interviewReport": {}
}
```

Returns `404 Not Found` when the report does not exist or does not belong to the authenticated user.

#### Download a Tailored Resume PDF

```http
POST /api/interview/resume/pdf/:interviewReportId
```

Returns `application/pdf` with:

```text
Content-Disposition: attachment; filename="resume_<interviewReportId>.pdf"
```

Returns `404 Not Found` when the report does not exist and `500` if resume PDF generation fails.

### Common Authentication Errors

| Status | Response |
|---|---|
| `401` | `{ "message": "token not provided." }` |
| `401` | `{ "message": "Token Invalid" }` |
| `401` | `{ "message": "Invalid token" }` |

## Screenshots and Demo

Screenshots and a hosted demo have not been included in the repository.

Add application screenshots here after capturing the running interface:

```md
![Login](./screenshots/login.png)
![Dashboard](./screenshots/dashboard.png)
![Interview Report](./screenshots/interview-report.png)
![PDF Download](./screenshots/resume-pdf.png)
```

Live demo URL: **Not provided**

## Available Scripts

### Backend

Run from `Backend/`:

| Command | Description |
|---|---|
| `npm run dev` | Starts `server.js` with Nodemon through `npx nodemon` |

The backend package does not currently define a separate production start script or test script.

### Frontend

Run from `Frontend/`:

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production build in `Frontend/dist/` |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Serves the built frontend locally |

## Data Models

### User

| Field | Type | Constraints |
|---|---|---|
| `username` | String | Required and unique |
| `email` | String | Required and unique |
| `password` | String | Required and stored as a bcrypt hash |

### Interview Report

| Field | Type | Description |
|---|---|---|
| `jobDescription` | String | Required target job description |
| `resume` | String | Extracted resume text |
| `selfDescription` | String | Candidate profile text |
| `matchScore` | Number | Match score from 0 to 100 |
| `technicalQuestions` | Array | Technical questions, intentions, and model answers |
| `behavioralQuestions` | Array | Behavioral questions, intentions, and model answers |
| `skillGaps` | Array | Skill name and severity |
| `preparationPlan` | Array | Day, focus, and task list |
| `user` | ObjectId | Reference to the report owner |
| `title` | String | Required generated job title |
| timestamps | Date fields | `createdAt` and `updatedAt` |

### Blacklisted Token

| Field | Type | Description |
|---|---|---|
| `token` | String | JWT invalidated by logout |
| timestamps | Date fields | Token blacklist creation and update times |

## Security and Configuration Notes

- Keep `JWT_SECRET`, `MONGO_URI`, and `GOOGLE_GENAI_API_KEY` private.
- Do not commit `Backend/.env`.
- The project currently uses hardcoded local frontend and backend URLs.
- The JWT is read from the `token` cookie for authentication.
- CORS is restricted to `http://localhost:5173` with credentials enabled.
- Logged-out JWTs are stored in MongoDB for blacklist checks.
- API keys and credentials should be supplied through environment variables.

## Limitations

- The repository does not include a test suite or test scripts.
- The frontend and backend are configured for local development URLs.
- The backend does not define an explicit frontend environment-variable-based API URL.
- The repository does not include deployment configuration or a live demo URL.
- PDF generation requires a working Chromium/Puppeteer environment.
- The report controller reads `req.file.buffer` for PDF parsing, so the resume-upload path is the implemented PDF workflow; profile-only generation is not fully isolated in the backend implementation.