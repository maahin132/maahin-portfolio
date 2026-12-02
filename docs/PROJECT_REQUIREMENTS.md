
# Project Requirements

## 1. Project Overview

Maahin Portfolio is a personal portfolio website developed to showcase technical skills, development projects, learning progress, and professional services.

The main objective is to create a professional online presence and provide visitors with an easy way to explore projects and contact the developer.

## 2. Project Objectives

- Build a professional personal portfolio website.
- Showcase completed and ongoing projects.
- Display technical skills and technologies.
- Present educational and development journey.
- Provide information about development services.
- Allow visitors to submit contact messages.
- Maintain a scalable and organized application architecture.

## 3. Target Users

### 3.1 Visitors

Visitors may include:
- Recruiters
- Potential clients
- Developers
- Students
- Other interested users

### 3.2 Administrator

The administrator will manage portfolio information through a planned admin dashboard.

Administrator functionality is not yet implemented.

## 4. Functional Requirements

### 4.1 Home Section

- Introduce the developer.
- Display a professional introduction.
- Provide navigation to other portfolio sections.

### 4.2 About Section

- Display personal professional information.
- Present educational background.
- Describe development interests and goals.

### 4.3 Projects Section

- Display portfolio projects.
- Show project descriptions.
- Present technologies used.
- Provide project links when available.

Planned project entries:
- WoodHub
- RentHub
- SPICEORA

### 4.4 Skills and Technologies

- Display technical skills.
- Organize skills into categories.
- Present relevant technologies.

### 4.5 My Journey

- Present educational background.
- Show development and learning milestones.

### 4.6 Now Learning

- Display technologies and concepts currently being learned.
- Communicate ongoing development progress.

### 4.7 Services

Planned service categories:

- Portfolio websites
- Business websites
- Full-stack web applications
- Admin dashboards
- E-commerce websites

### 4.8 Contact

- Provide a contact form.
- Collect visitor name, email, subject, and message.
- Send submitted information to the backend API.
- Store contact messages in PostgreSQL.
- Return appropriate success or error responses.

The contact submission API has been implemented and tested locally.

## 5. Backend Requirements

The backend is developed using Node.js, Express.js, and TypeScript.

Requirements include:

- REST API architecture.
- JSON request and response handling.
- Frontend origin configuration through CORS.
- HTTP security headers using Helmet.
- Database connectivity through Prisma ORM.
- Contact message storage.
- Environment-based configuration.

## 6. Database Requirements

PostgreSQL is used for persistent data storage.

The current Prisma schema includes:

- Admin
- Project
- Skill
- ContactMessage

The database must support storing and retrieving structured portfolio information as the related APIs are developed.

## 7. Security Requirements

- Store sensitive configuration in environment variables.
- Never expose database credentials in frontend code.
- Exclude private environment files from Git.
- Use secure password hashing when administrator authentication is implemented.
- Validate incoming API data.
- Configure permitted frontend origins.
- Introduce appropriate request rate limiting.

Some additional security requirements are planned for future implementation.

## 8. Non-Functional Requirements

### 8.1 Performance

- Keep pages responsive.
- Avoid unnecessary API requests.
- Optimize frontend assets.

### 8.2 Usability

- Provide clear navigation.
- Maintain readable content.
- Make the interface easy to understand.

### 8.3 Maintainability

- Keep frontend and backend separated.
- Use TypeScript for structured development.
- Organize code into reusable modules.
- Maintain project documentation.

### 8.4 Scalability

- Keep the backend modular.
- Use a structured relational database.
- Allow additional APIs and features to be introduced.

### 8.5 Compatibility

- Support modern desktop and mobile browsers.
- Maintain a responsive interface across screen sizes.

## 9. Technology Requirements

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| UI Library | React |
| Programming Language | TypeScript |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Version Control | Git and GitHub |
| Code Editor | Visual Studio Code |

## 10. Development Requirements

- Maintain separate frontend and backend directories.
- Use environment variables for configuration.
- Track database changes through Prisma migrations.
- Test APIs before frontend integration.
- Commit and push verified changes to GitHub.
- Update documentation as development progresses.

## 11. Future Requirements

The following features are planned:

- Administrator authentication.
- Admin dashboard.
- Project management functionality.
- Skills management functionality.
- Contact message management.
- Improved API validation.
- Rate limiting and spam protection.
- Production deployment.

## 12. Current Project Status

The following foundations have been completed:

- Frontend project setup.
- Express backend setup.
- PostgreSQL database configuration.
- Prisma ORM integration.
- Initial database migration.
- API health check.
- Database health check.
- Contact message submission API.
- Local contact API testing.

Other planned functionality will be implemented in future development phases.
