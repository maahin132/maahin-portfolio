
# Maahin Portfolio

A personal portfolio website showcasing my development journey, technical skills, projects, and services as a Full Stack Developer.

## About

I am a B.Sc. IT student specializing in Artificial Intelligence and Machine Learning, currently building my skills in full-stack web development.

This portfolio is being developed to present my work, share my learning journey, and provide a way for visitors to connect with me.

## Project Status

**Status:** In Development

The project is being developed with a separate frontend and backend architecture.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript

### Backend
- Node.js
- Express.js
- TypeScript

### Database
- PostgreSQL
- Prisma ORM

### Development Tools
- Git
- GitHub
- VS Code

## Project Structure

```text
maahin-portfolio/
├── frontend/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── validators/
│   └── prisma/
├── database/
│   └── prisma/
├── docs/
├── .github/
├── README.md
└── .gitignore
```

## Current Features

- Separate frontend and backend setup
- Express.js backend API
- PostgreSQL database integration
- Prisma ORM configuration
- API health check endpoint
- Database health check endpoint
- Contact form API for saving messages

## Planned Sections

- Home
- About
- Projects
- Skills and Technologies
- My Journey
- Now Learning
- Services
- Contact

## Projects

The portfolio will showcase projects including:

- WoodHub
- RentHub
- SPICEORA

## Local Development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

http://localhost:3000

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at:

http://localhost:5000

### Environment Variables

Create a `.env` file inside the `backend` directory.

Configure the following variables:

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
DATABASE_URL=your_postgresql_connection_string
```

Never commit your actual `.env` file or database credentials.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | API health check |
| GET | `/api/health/db` | Database connection check |
| POST | `/api/contact` | Submit a contact message |

## Database

The project currently uses PostgreSQL with Prisma ORM.

Database models include:

- Admin
- Project
- Skill
- ContactMessage

## Documentation

Additional project documentation is maintained in the `docs/` directory.

## Author

**Maahin Suthar**

B.Sc. IT (Artificial Intelligence & Machine Learning)

Gokul Global University

## License

This project is currently private and is not licensed for redistribution.
