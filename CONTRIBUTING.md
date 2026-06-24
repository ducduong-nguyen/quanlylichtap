# Contributing to Gym Schedule Manager

Thank you for your interest in contributing to Gym Schedule Manager! Here are some guidelines to help you get started.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/quanlylichtap.git
   cd quanlylichtap
   ```

3. **Create a new branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

### With Docker (Recommended)
```bash
docker compose up --build
```

### Without Docker
1. Install PostgreSQL locally
2. Create database:
   ```bash
   createdb gym_schedule
   ```

3. Backend:
   ```bash
   cd backend
   npm install
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/gym_schedule npm start
   ```

4. Frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```

## Making Changes

### Code Style
- Use meaningful variable names
- Add comments for complex logic
- Follow existing code patterns
- Keep components small and focused

### Frontend (React)
- Use functional components and hooks
- Keep state management simple
- Test in multiple browsers
- Ensure responsive design (mobile-friendly)

### Backend (Express)
- Use async/await for database operations
- Add proper error handling
- Validate input data
- Use meaningful HTTP status codes

### Database
- Don't modify schema without discussion
- Test migrations thoroughly
- Document any new fields

## Testing

Before submitting:
1. Test locally with `docker compose up --build`
2. Test create, read, update, delete operations
3. Test filters and search
4. Test export functionality
5. Check browser console for errors

## Commit Messages

Write clear, descriptive commit messages:
```
feat: add new feature description
fix: fix specific bug
docs: update documentation
refactor: code restructuring
test: add or update tests
```

## Pull Request Process

1. **Update README** if adding features
2. **Update `.env.example`** if adding new environment variables
3. **Write descriptive PR title** (e.g., "Add user authentication")
4. **Describe changes** in PR description
5. **Reference issues** if applicable (Closes #123)

## Feature Ideas

Some areas for contribution:
- Weekly/monthly workout charts
- User authentication and multi-user support
- Workout templates and quick-start
- Rest day tracking
- Mobile app version
- Dark/light theme toggle
- Multi-language support
- Advanced analytics

## Reporting Bugs

Create an issue with:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if relevant
- OS and browser info

## Questions?

Feel free to open an issue or discussion for questions!

## Code of Conduct

- Be respectful
- Welcome all skill levels
- Help others learn
- Provide constructive feedback

---

Happy coding! 💪
