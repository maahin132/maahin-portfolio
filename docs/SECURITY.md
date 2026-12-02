
# Security Documentation

## 1. Overview

Security is an important part of the Maahin Portfolio project.

The application uses a separate frontend and backend architecture. Security practices are followed to protect application configuration, API endpoints, and database access.

## 2. Environment Variables

Sensitive configuration values are stored in environment variables.

The backend uses:

- `PORT` – Backend server port.
- `FRONTEND_URL` – Permitted frontend origin.
- `DATABASE_URL` – PostgreSQL connection string.

Example:

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
DATABASE_URL=your_postgresql_connection_string
```

Never publish actual database credentials or private environment variables.

## 3. Git Security

The project uses Git for version control.

Security practices:

- Keep `.env` files out of Git.
- Do not commit passwords or database credentials.
- Review staged files before committing.
- Keep `.gitignore` updated.
- Never publish private keys or access tokens.

## 4. Backend Security

The Express backend currently uses the following middleware:

### Helmet

Helmet adds HTTP security headers to help protect the application.

### CORS

CORS is configured to allow requests from the configured frontend origin.

### Express Body Parsing

Express JSON and URL-encoded middleware process incoming request bodies.

### Morgan

Morgan provides HTTP request logging during development.

## 5. Database Security

PostgreSQL is used as the application database.

Security practices include:

- Store database credentials in environment variables.
- Use Prisma ORM for database operations.
- Avoid exposing database connection details.
- Keep database access on the backend.
- Use appropriate database permissions.

## 6. Password Security

The current database schema contains a `passwordHash` field for administrator accounts.

Administrator authentication and password hashing functionality have not yet been implemented.

Planned practices:

- Use a secure password hashing algorithm.
- Never store plain-text passwords.
- Protect authentication endpoints.
- Apply secure session or token management.

## 7. API Security

Current API protections include:

- Configured CORS.
- Helmet security headers.
- Basic required-field checks in the contact controller.
- Database operations handled by the backend.

Additional protections are planned:

- Schema-based request validation.
- Rate limiting.
- Spam protection.
- Improved error handling.
- Appropriate request size limits.

## 8. Admin Authorization

A protected administrator dashboard is planned.

Future requirements:

- No public administrator registration.
- Secure administrator login.
- Server-side authentication checks.
- Role-based authorization where required.
- Protected administrator endpoints.
- Secure session management.

These features must be implemented before administrator functionality is released.

## 9. Error Handling

The backend should return appropriate error responses without exposing:

- Database credentials.
- Internal configuration.
- Stack traces to public users.
- Sensitive server information.

Detailed error information should remain in protected server logs.

## 10. Production Security Checklist

Before production deployment:

- [ ] Configure production environment variables.
- [ ] Verify `.env` is excluded from Git.
- [ ] Use HTTPS.
- [ ] Configure production CORS origins.
- [ ] Implement request rate limiting.
- [ ] Add robust request validation.
- [ ] Review database permissions.
- [ ] Implement secure administrator authentication.
- [ ] Protect administrator API routes.
- [ ] Review error responses and logging.
- [ ] Test security-related functionality.

## 11. Security Maintenance

Security should be reviewed whenever new functionality is introduced.

Dependencies should be monitored and updated carefully, with compatibility and testing considered before major upgrades.

## 12. Current Security Status

Implemented:

- Helmet middleware.
- CORS configuration.
- Environment-based database configuration.
- `.env` exclusion through Git ignore rules.
- Basic contact request validation.

Planned:

- Advanced request validation.
- Rate limiting and spam protection.
- Administrator authentication.
- Server-side authorization.
- Production security review.
