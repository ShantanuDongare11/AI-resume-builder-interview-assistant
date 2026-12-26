# AI Resume Builder & Interview Assistant

An AI-powered web application that helps candidates analyse their resumes, prepare for job interviews, and generate job-specific, ATS-friendly resumes using Google Gemini AI.

## Overview

Finding the right job requires more than just having a resume. Candidates need to understand how well their skills match a job description, identify missing skills, prepare for interviews, and present their experience effectively.

This project aims to simplify that process using Artificial Intelligence.

Users can upload an existing resume in PDF format, provide a self-description and a job description, and receive an AI-generated interview preparation report. The application can also generate a tailored resume in PDF format.

## Features

- **User Authentication:** Register, log in and log out securely.
- **Resume Upload:** Upload an existing resume in PDF format.
- **AI Resume Analysis:** Analyse the candidate's resume against a job description.
- **Job Match Score:** Generate a match score between the candidate's profile and the target job.
- **Technical Interview Questions:** Generate relevant technical questions with explanations and suggested answers.
- **Behavioural Interview Questions:** Prepare for behavioural interview questions.
- **Skill Gap Analysis:** Identify missing skills and classify their severity.
- **Preparation Plan:** Generate a day-wise interview preparation plan.
- **AI Resume Generation:** Create a job-specific, ATS-friendly resume.
- **PDF Export:** Download the generated resume as a PDF.
- **Report History:** Access previously generated interview reports.

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Building reusable UI components |
| Vite | Frontend development server and build tool |
| React Router | Client-side navigation |
| Axios | HTTP requests to the backend |
| Sass (SCSS) | Styling and design |
| JavaScript | Application logic |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API and server |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication tokens |
| bcryptjs | Password hashing |
| Cookie Parser | Reading authentication cookies |
| CORS | Secure frontend-backend communication |
| Multer | PDF file uploads |
| dotenv | Environment configuration |

### AI and Document Processing

| Technology | Purpose |
|---|---|
| Google Gemini API | AI-powered resume and interview analysis |
| @google/genai | Gemini API integration |
| Zod | Structured data validation |
| zod-to-json-schema | Converting Zod schemas into JSON schemas |
| pdf-parse | Extracting text from uploaded PDF resumes |
| Puppeteer | Generating PDF documents from HTML |

## Project Architecture

```text
AI-Resume-Builder/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── interview.controller.js
│   │   │
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   └── file.middleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── user.model.js
│   │   │   ├── blacklist.model.js
│   │   │   └── interviewReport.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   │
│   │   ├── services/
│   │   │   └── ai.service.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── interview/
│   │   │
│   │   ├── App.jsx
│   │   ├── app.routes.jsx
│   │   ├── main.jsx
│   │   └── style.scss
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

## How It Works

### 1. User Authentication

Users register and log in using their credentials. Passwords are hashed using bcryptjs. JWT-based authentication and HTTP-only cookies are used to manage authenticated sessions.

### 2. Resume Upload and Analysis

The user uploads a PDF resume and provides:
- Self-description
- Target job description

Multer handles the upload in memory, and pdf-parse extracts the resume text.

### 3. AI Interview Report

The extracted resume information, self-description and job description are passed to Google Gemini.

The AI generates structured information including:
- Job match score
- Technical interview questions
- Behavioural interview questions
- Skill gaps and their severity
- Day-wise preparation plan

Zod and JSON Schema are used to structure the AI response.

### 4. Resume PDF Generation

The application sends the candidate's information and job description to Gemini to generate tailored resume HTML.

Puppeteer converts the generated HTML into a downloadable PDF document.

### 5. Report Storage

Interview reports are stored in MongoDB using Mongoose and can be retrieved by the authenticated user.

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file using `.env.example`.

Configure the following environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

The backend should run at:

`http://localhost:3000`

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the frontend at:

`http://localhost:5173`

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/get-me` | Get current authenticated user |

### Interview APIs

All interview endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/interview/` | Generate an AI interview report |
| GET | `/api/interview/` | Retrieve all interview reports |
| GET | `/api/interview/report/:interviewId` | Retrieve a specific report |
| POST | `/api/interview/resume/pdf/:interviewReportId` | Generate and download a tailored resume PDF |

For interview report generation, send multipart form data containing:

- `resume` — PDF file (maximum 3 MB)
- `selfDescription` — Candidate's self-description
- `jobDescription` — Target job description

## Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Protected API endpoints.
- Environment variables for API keys and database credentials.
- CORS configuration for frontend-backend communication.
- File upload size limit.

Never commit your `.env` file or expose API keys, database passwords or JWT secrets.

## Future Improvements

- Resume templates and customization.
- Multiple resume formats.
- AI-powered resume scoring and improvement suggestions.
- Live mock interview simulation.
- Job recommendation system.
- Resume version management.
- Deployment and cloud hosting.
- Automated resume quality analysis.

## Author

**Shantanu Dongare**

Master's Student – Data Science
HAW Kiel, Germany

Interested in Artificial Intelligence, Data Science, Full-Stack Development and building practical AI-powered applications.

- GitHub: https://github.com/ShantanuDongare11
- LinkedIn: linkedin.com/in/shantanu-dongare-472a97249



---

If you find this project useful, consider giving the repository a ⭐ on GitHub.

**Disclaimer:** AI-generated interview suggestions and resume content should be reviewed and verified by the user before use.