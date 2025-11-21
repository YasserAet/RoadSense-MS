# Contributing to RoadSense

Thank you for your interest in contributing to the RoadSense project! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing Guidelines](#testing-guidelines)

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the project
- Show empathy towards other contributors

## Getting Started

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- Git
- PostgreSQL 14+ (for local development)

### Initial Setup

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/RoadSense-MS.git
cd RoadSense-MS
```

3. Add upstream remote:
```bash
git remote add upstream https://github.com/YasserAet/RoadSense-MS.git
```

4. Install dependencies:
```bash
npm run install:all
```

5. Set up environment files:
```bash
cp dashboard/.env.example dashboard/.env
cp export-sig/.env.example export-sig/.env
cp priorisation/.env.example priorisation/.env
```

## Development Workflow

### Branch Naming

Use descriptive branch names following this pattern:
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring
- `test/description` - Test additions/updates

Example: `feature/add-heatmap-layer`

### Development Process

1. Create a new branch:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes following coding standards

3. Test your changes:
```bash
npm run test:all
```

4. Commit your changes (see commit guidelines below)

5. Push to your fork:
```bash
git push origin feature/your-feature-name
```

6. Create a Pull Request

## Coding Standards

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow ESLint configuration
- Use Prettier for code formatting
- Prefer functional components in React
- Use async/await over promises
- Write meaningful variable/function names

### React Components

```typescript
// Good
export default function UserProfile({ userId }: UserProfileProps) {
  const [user, setUser] = useState<User | null>(null)
  
  useEffect(() => {
    fetchUser(userId).then(setUser)
  }, [userId])
  
  if (!user) return <Loading />
  
  return <div>{user.name}</div>
}
```

### NestJS Services

```typescript
// Good
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}
  
  async findById(id: string): Promise<User> {
    return this.userRepository.findOne({ where: { id } })
  }
}
```

### File Organization

```
src/
├── components/       # Reusable components
├── pages/           # Page components
├── hooks/           # Custom hooks
├── services/        # API services
├── types/           # TypeScript types/interfaces
├── utils/           # Utility functions
└── config/          # Configuration files
```

### Naming Conventions

- **Files**: PascalCase for components (`UserProfile.tsx`), camelCase for utilities (`formatDate.ts`)
- **Components**: PascalCase (`UserProfile`, `MapComponent`)
- **Functions**: camelCase (`fetchUserData`, `calculatePriority`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`, `MAX_FILE_SIZE`)
- **Interfaces/Types**: PascalCase with descriptive names (`User`, `DefectFilter`)

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
# Good commits
git commit -m "feat(dashboard): add defect heatmap layer to map component"
git commit -m "fix(priority): correct cost calculation for potholes"
git commit -m "docs(readme): update installation instructions"

# Bad commits
git commit -m "fixed stuff"
git commit -m "WIP"
git commit -m "asdf"
```

### Detailed Commit

```
feat(export-sig): add MBTiles export functionality

- Implement MBTiles generation using GDAL
- Add zoom level configuration
- Include metadata in tiles
- Add endpoint /api/export/mbtiles

Closes #123
```

## Pull Request Process

### Before Creating PR

1. Update your branch with latest upstream:
```bash
git fetch upstream
git rebase upstream/main
```

2. Ensure all tests pass:
```bash
npm run test:all
```

3. Ensure code is properly formatted:
```bash
cd dashboard && npm run format
cd export-sig && npm run format
cd priorisation && npm run format
```

4. Update documentation if needed

### PR Title Format

Use the same format as commit messages:
```
feat(dashboard): add real-time defect notifications
fix(priority): resolve ranking calculation edge case
```

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Related Issues
Closes #123
```

### Review Process

- At least one approval required
- All CI checks must pass
- No merge conflicts
- Code follows style guidelines
- Documentation updated

## Testing Guidelines

### Unit Tests

```typescript
// dashboard/src/components/StatsCard.test.tsx
import { render, screen } from '@testing-library/react'
import StatsCard from './StatsCard'

describe('StatsCard', () => {
  it('renders title and value correctly', () => {
    render(<StatsCard title="Total Defects" value={150} color="primary" icon="defects" />)
    expect(screen.getByText('Total Defects')).toBeInTheDocument()
    expect(screen.getByText('150')).toBeInTheDocument()
  })
})
```

### Integration Tests

```typescript
// export-sig/src/export/export.service.spec.ts
describe('ExportService', () => {
  it('should export GeoJSON with correct structure', async () => {
    const result = await service.exportGeoJSON({})
    expect(result.type).toBe('FeatureCollection')
    expect(result.features).toBeInstanceOf(Array)
  })
})
```

### Coverage Requirements

- Minimum 70% code coverage
- All public APIs must be tested
- Critical paths must have integration tests

### Running Tests

```bash
# All tests
npm run test:all

# Specific service
npm run test:dashboard
npm run test:export
npm run test:priority

# With coverage
cd dashboard && npm run test:coverage
```

## Code Review Checklist

### For Reviewers

- [ ] Code follows project style guidelines
- [ ] Changes are well-documented
- [ ] Tests are included and pass
- [ ] No console.log or debugging code
- [ ] Error handling is appropriate
- [ ] Performance considerations addressed
- [ ] Security implications reviewed
- [ ] Accessibility standards met (frontend)

### For Contributors

- [ ] Self-reviewed code
- [ ] Comments added for complex logic
- [ ] No unnecessary files included
- [ ] Environment variables documented
- [ ] README updated if needed
- [ ] Migration scripts included (if DB changes)

## Documentation

### Code Comments

```typescript
// Good: Explains WHY, not WHAT
// Calculate priority using weighted factors to ensure
// critical segments on high-traffic roads are prioritized
const priorityScore = calculateWeightedScore(segment, weights)

// Bad: States the obvious
// Set the priority score
const priorityScore = calculateWeightedScore(segment, weights)
```

### JSDoc for Public APIs

```typescript
/**
 * Calculates priority score for a road segment
 * @param segment - The road segment to analyze
 * @param defects - Associated defect data
 * @returns Priority score between 0-100
 */
export function calculatePriority(
  segment: RoadSegment,
  defects: SegmentDefect
): number {
  // Implementation
}
```

## Questions or Need Help?

- Check existing issues and documentation
- Ask in project discussions
- Contact maintainers via email
- Join our development chat (if available)

## Recognition

Contributors will be recognized in:
- README.md Contributors section
- Release notes for significant contributions
- Project documentation

Thank you for contributing to RoadSense! 🚀
