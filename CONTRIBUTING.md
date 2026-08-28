# Contributing to BebeAI

Thank you for your interest in contributing to BebeAI! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful, inclusive, and professional in all interactions.

## Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/BebeAI.git
   cd BebeAI
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Install dependencies**
   ```bash
   npm run install-all
   ```

4. **Make your changes**
   - Follow the code style guidelines
   - Write tests for new features
   - Update documentation as needed

5. **Test your changes**
   ```bash
   npm run test
   npm run lint
   ```

6. **Commit your changes**
   ```bash
   git commit -m "feat: add your feature"
   ```

7. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **Create a Pull Request**
   - Provide a clear title and description
   - Reference related issues
   - Include screenshots for UI changes

## Development Setup

### Prerequisites
- Node.js 18+
- Python 3.8+
- Docker & Docker Compose
- PostgreSQL 14+

### Local Development

```bash
# Start development environment
docker-compose up -d

# Install dependencies
npm run install-all

# Run development servers
npm run dev
```

## Coding Standards

### TypeScript
- Use TypeScript for type safety
- Follow strict mode
- Document complex logic with comments

### Naming Conventions
- PascalCase for components and classes
- camelCase for functions and variables
- UPPERCASE for constants
- kebab-case for file names

### Style
- Use Prettier for formatting
- Use ESLint for linting
- Max line length: 100 characters

### Testing
- Write unit tests for new features
- Aim for 80%+ code coverage
- Use Jest for testing

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Code change that improves performance
- `test`: Adding missing tests
- `chore`: Changes to build process, dependencies, etc.

### Example
```
feat(chat): add message reactions

Implement emoji reactions for chat messages.
Users can now add reactions to any message.

Closes #123
```

## Pull Request Process

1. Ensure tests pass: `npm run test`
2. Ensure code lints: `npm run lint`
3. Update documentation
4. Add yourself to CONTRIBUTORS.md
5. Request review from maintainers

## Reporting Bugs

Use GitHub Issues with the bug template:

- **Description**: Clear description of the bug
- **Steps to Reproduce**: Numbered steps
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Environment**: OS, Node version, etc.
- **Attachments**: Screenshots, logs, etc.

## Feature Requests

Use GitHub Issues with the feature template:

- **Description**: Clear description of the feature
- **Motivation**: Why this feature is needed
- **Proposed Solution**: How you would implement it
- **Alternatives**: Other possible approaches

## Questions?

- 📖 Check [documentation](./docs)
- 💬 Start a [discussion](https://github.com/beyoutheone-cpu/BebeAI/discussions)
- 📧 Email: support@bebeai.dev

Thank you for contributing to BebeAI! 🎉
