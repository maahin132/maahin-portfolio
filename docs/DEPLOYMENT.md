
# Deployment Guide

## Maahin Portfolio

This document describes the planned deployment process for the Maahin Portfolio application.

The project contains two main applications:

- Frontend: Next.js
- Backend: Express.js with TypeScript

The backend uses PostgreSQL as its database and Prisma ORM for database operations.

## 1. Deployment Requirements

Before deployment, ensure the following are available:

- Production hosting for the frontend.
- Production hosting for the backend.
- PostgreSQL production database.
- GitHub repository.
- Node.js runtime compatible with the project.
- Production environment variables.
- Domain name (optional).

## 2. Frontend Deployment

The frontend is developed using Next.js.

### Planned Steps

1. Push the latest frontend code to GitHub.
2. Connect the GitHub repository to a suitable hosting platform.
3. Configure the frontend build settings.
4. Add the backend API URL as an environment variable.
5. Build and deploy the frontend.
6. Test all website sections and navigation.
7. Verify the contact form integration.

### Frontend Environment Variable

Example:

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

Replace the example URL with the actual deployed backend URL.

## 3. Backend Deployment

The backend is developed using Express.js and TypeScript.

### Planned Steps

1. Deploy the backend application to a suitable hosting platform.
2. Install production dependencies.
3. Build the TypeScript application.
4. Configure production environment variables.
5. Generate Prisma Client.
6. Apply database migrations.
7. Start the backend server.
8. Test the API endpoints.

### Backend Build Command

```bash
npm run build
```

### Backend Start Command

```bash
npm start
```

## 4. Database Deployment

The application uses PostgreSQL with Prisma ORM.

### Planned Steps

1. Create a production PostgreSQL database.
2. Configure the production database connection.
3. Update the `DATABASE_URL` environment variable.
4. Apply migrations using Prisma.
5. Verify the database connection.
6. Test database operations.

### Migration Command

```bash
npx prisma migrate deploy
```

Run this command from the backend directory.

## 5. Production Environment Variables

Environment variables must be configured securely in the hosting platform.

### Backend Variables

```env
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
DATABASE_URL=your-production-database-connection
```

### Important Security Rules

- Never upload `.env` files to GitHub.
- Never expose database credentials.
- Never store passwords in plain text.
- Use strong production secrets.
- Restrict CORS to the actual frontend domain.
- Keep production credentials private.

## 6. Post-Deployment Testing

After deployment, verify the following:

- [ ] Frontend website loads successfully.
- [ ] Backend server starts successfully.
- [ ] API health endpoint responds correctly.
- [ ] Database connection works.
- [ ] Contact API accepts valid requests.
- [ ] Contact messages are saved correctly.
- [ ] Frontend can communicate with the backend.
- [ ] Invalid requests are handled properly.
- [ ] Admin routes are protected after authentication is implemented.
- [ ] Website works on desktop and mobile devices.

## 7. Deployment Security Checklist

- [ ] HTTPS is enabled.
- [ ] Environment variables are secured.
- [ ] Database credentials are protected.
- [ ] Production CORS settings are configured.
- [ ] API rate limiting is implemented.
- [ ] Input validation is enabled.
- [ ] Admin authorization is implemented before dashboard release.
- [ ] Database backups are configured.

## 8. Deployment Status

**Current Status: Not Deployed**

The project is currently under development in a local environment.

Production deployment will begin after frontend development, backend improvements, security implementation, and testing are completed.

## 9. Maintenance

After deployment:

- Monitor application errors.
- Keep dependencies updated.
- Review security issues.
- Maintain database backups.
- Test important features after updates.
- Update documentation when deployment settings change.

---

**Last Updated:** 2 December 2026
