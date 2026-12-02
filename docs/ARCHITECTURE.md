
# System Architecture

## 1. Overview

Maahin Portfolio is a personal portfolio website designed to showcase development skills, projects, learning progress, and services.

The application follows a separated frontend and backend architecture. This keeps the user interface, server-side logic, and database responsibilities organized independently.

## 2. High-Level Architecture

The system consists of three main layers:

1. Frontend – Handles the user interface and visitor interactions.
2. Backend – Handles API requests, application logic, and database operations.
3. Database – Stores portfolio information and contact messages.

```text
                 VISITOR
                    |
                    v
             NEXT.JS FRONTEND
              (React + TypeScript)
                    |
                    | HTTP API Requests
                    v
             EXPRESS BACKEND
              (Node.js + TypeScript)
                    |
                    v
                PRISMA ORM
                    |
                    v
              POSTGRESQL
```

## 3. Frontend Architecture

The frontend is developed using Next.js, React, and TypeScript.

Responsibilities:

- Display portfolio information.
- Present projects and technical skills.
- Provide navigation between portfolio sections.
- Allow visitors to interact with the contact form.
- Communicate with the backend through HTTP APIs.

Development URL:

`http://localhost:3000`

## 4. Backend Architecture

The backend is developed using Node.js, Express.js, and TypeScript.

Responsibilities:

- Handle incoming HTTP requests.
- Provide API endpoints.
- Process contact form submissions.
- Validate incoming data.
- Communicate with PostgreSQL through Prisma ORM.

Development URL:

`http://localhost:5000`

### Backend Folder Responsibilities

| Folder | Responsibility |
|---|---|
| config | Application configuration and Prisma connection |
| controllers | Handle request and response logic |
| routes | Define API endpoints |
| validators | Validate incoming request data |
| services | Business logic |
| middleware | Request processing and security |
| models | Model-related organization |
| utils | Reusable utility functions |

## 5. Database Architecture

PostgreSQL is used as the relational database.

Prisma ORM provides communication between the backend and database.

Current database models:

- Admin
- Project
- Skill
- ContactMessage

### Contact Message Flow

1. A visitor submits a contact message.
2. The frontend sends a POST request.
3. Express receives the request.
4. The contact controller processes the submitted data.
5. Prisma saves the message in PostgreSQL.
6. The backend returns a response.

## 6. API Communication

The frontend and backend communicate through HTTP requests.

Current API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome response |
| GET | `/api/health` | API health check |
| GET | `/api/health/db` | Database health check |
| POST | `/api/contact` | Submit contact message |

## 7. Security Considerations

The backend currently uses:

- Helmet for HTTP security headers.
- CORS for controlling permitted frontend origins.
- Environment variables for database configuration.
- Express JSON middleware for request parsing.

Additional protections such as authentication, rate limiting, and advanced validation are planned for future development.

## 8. Future Architecture Improvements

Planned improvements include:

- Secure admin authentication.
- Admin dashboard integration.
- Project management APIs.
- Skills management APIs.
- Contact message management.
- Improved request validation and rate limiting.
- Production deployment configuration.

## 9. Current Development Status

The frontend and backend foundations have been created.

The Express API is connected to PostgreSQL through Prisma, and the contact message submission endpoint has been implemented and tested locally.

Other planned features will be documented as they are implemented.
