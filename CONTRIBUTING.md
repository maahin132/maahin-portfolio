
# Contributing Guidelines

Thank you for your interest in contributing to the Maahin Portfolio project.

These guidelines explain how to suggest improvements, report bugs, and contribute code.

## 1. Getting Started

Before making changes:

1. Fork the GitHub repository.
2. Clone your fork to your local machine.
3. Open the project in Visual Studio Code.
4. Install the required dependencies.
5. Create a new branch for your changes.

Repository:

https://github.com/maahin132/maahin-portfolio

## 2. Project Structure

The project is organized into separate frontend, backend, database, and documentation directories.

```text
maahin-portfolio/
├── frontend/
├── backend/
├── database/
├── docs/
├── .github/
├── README.md
└── .gitignore
```

## 3. Development Guidelines

- Follow the existing project structure.
- Write clean and readable code.
- Use TypeScript where configured.
- Use meaningful variable and function names.
- Avoid unnecessary dependencies.
- Keep frontend and backend responsibilities separate.
- Follow the existing database design conventions.
- Update documentation when necessary.

## 4. Branch Naming

Use descriptive branch names.

Examples:

- `feature/contact-form`
- `feature/admin-dashboard`
- `fix/api-validation`
- `docs/update-readme`

## 5. Commit Messages

Write clear and meaningful commit messages.

Examples:

- `feat(frontend): add projects section`
- `feat(backend): add project API`
- `fix(contact): handle invalid email`
- `docs: update deployment guide`
- `refactor(backend): improve error handling`

## 6. Testing

Before submitting changes:

- Run the relevant frontend or backend checks.
- Run backend type checking.
- Test modified API endpoints.
- Verify database changes.
- Check for unexpected errors.

Backend type-check command:

```bash
npm run typecheck
```

Run it from the backend directory.

## 7. Pull Request Process

1. Commit your changes.
2. Push your branch to your fork.
3. Open a Pull Request against the main repository.
4. Explain what you changed.
5. Include screenshots for relevant UI changes.
6. Mention any testing performed.

Use the repository Pull Request template when available.

## 8. Reporting Bugs

When reporting a bug, include:

- A clear description of the issue.
- Steps to reproduce it.
- Expected behavior.
- Actual behavior.
- Relevant screenshots or error messages.
- Environment details, when useful.

Use the GitHub Bug Report template when available.

## 9. Security

- Never commit `.env` files.
- Never share database credentials or secret keys.
- Do not expose private admin credentials.
- Report security vulnerabilities responsibly.
- Do not include sensitive information in issues or pull requests.

## 10. Code of Conduct

All contributors are expected to communicate respectfully and professionally.

Constructive feedback and collaboration are encouraged.

---

Thank you for helping improve the Maahin Portfolio project.
