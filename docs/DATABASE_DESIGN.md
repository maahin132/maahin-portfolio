
# Database Design

## 1. Overview

Maahin Portfolio uses PostgreSQL as its relational database and Prisma ORM to manage database operations.

The database stores portfolio-related information, including administrator details, projects, technical skills, and contact messages.

## 2. Database Technology

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database |
| Prisma ORM | Database access and query management |
| Prisma Migrations | Database schema version control |

## 3. Database Configuration

The database connection is configured through an environment variable.

```env
DATABASE_URL=your_postgresql_connection_string
```

The actual database credentials must remain inside the private `.env` file and must never be committed to GitHub.

## 4. Database Models

The current Prisma schema contains four models.

### 4.1 Admin

Stores administrator account information.

| Field | Type | Description |
|---|---|---|
| id | String | Unique identifier |
| name | String | Administrator name |
| email | String | Unique email address |
| passwordHash | String | Hashed password |
| createdAt | DateTime | Account creation time |
| updatedAt | DateTime | Last update time |

Note: Admin authentication functionality is planned and has not yet been implemented.

### 4.2 Project

Stores portfolio project information.

| Field | Type | Description |
|---|---|---|
| id | String | Unique identifier |
| title | String | Project title |
| slug | String | Unique project slug |
| description | Text | Project description |
| shortDescription | String? | Optional short description |
| techStack | String[] | Technologies used |
| imageUrl | String? | Optional project image |
| liveUrl | String? | Optional live project URL |
| githubUrl | String? | Optional GitHub URL |
| featured | Boolean | Featured project status |
| createdAt | DateTime | Creation time |
| updatedAt | DateTime | Last update time |

### 4.3 Skill

Stores technical skills and their categories.

| Field | Type | Description |
|---|---|---|
| id | String | Unique identifier |
| name | String | Skill name |
| category | String | Skill category |
| level | Int? | Optional skill level |
| createdAt | DateTime | Creation time |
| updatedAt | DateTime | Last update time |

The combination of `name` and `category` must be unique.

### 4.4 ContactMessage

Stores messages submitted through the portfolio contact form.

| Field | Type | Description |
|---|---|---|
| id | String | Unique identifier |
| name | String | Sender name |
| email | String | Sender email |
| subject | String | Message subject |
| message | Text | Message content |
| status | MessageStatus | Message status |
| createdAt | DateTime | Submission time |
| updatedAt | DateTime | Last update time |

The default message status is `UNREAD`.

## 5. Message Status Enum

The database defines the following message statuses:

- `UNREAD` – Message has not been read.
- `READ` – Message has been read.
- `REPLIED` – A reply has been recorded.

## 6. Database Relationship Overview

The current schema contains four independent models:

```text
Admin

Project

Skill

ContactMessage
```

No explicit foreign-key relationships are currently defined between these models.

## 7. Contact Message Data Flow

When a visitor submits the contact form:

1. The frontend sends a POST request to `/api/contact`.
2. The Express backend receives the request.
3. The contact controller checks the required fields.
4. Prisma creates a new ContactMessage record.
5. PostgreSQL stores the submitted information.
6. The backend returns a success response.

## 8. Prisma Migration Management

Prisma Migrate is used to manage database schema changes.

Migration files are maintained inside:

```text
database/
└── prisma/
    ├── migrations/
    └── schema.prisma
```

Useful commands:

```bash
# Generate Prisma Client
npx prisma generate

# Check migration status
npx prisma migrate status

# Create and apply a development migration
npx prisma migrate dev --name migration_name
```

Run Prisma commands from the backend directory.

## 9. Database Security

The following practices are used:

- Database credentials are stored in environment variables.
- The `.env` file is excluded from Git tracking.
- Prisma ORM is used for structured database operations.
- Passwords are represented by a `passwordHash` field rather than a plain-text password field.

Additional database access controls and administrator authentication will be implemented in future development.

## 10. Current Database Status

- PostgreSQL database created successfully.
- Prisma ORM configured.
- Initial database migration applied successfully.
- Prisma Client generated.
- Database connection verified through the backend health endpoint.
- Contact message insertion tested successfully.

## 11. Future Improvements

Planned database improvements include:

- Additional validation and data constraints.
- Secure administrator authentication.
- Improved database backup strategy.
- Additional models if future features require them.
- Database indexing where query performance requires it.
