# CLAUDE.md

AI assistant guidance for @shared/rbac

## Build Commands

```bash
npm install     # Install dependencies
npm run build   # Build TypeScript
npm test        # Run tests
npm run lint    # Run linter
```

## Architecture

```
src/
├── index.ts           # Main exports
├── types.ts           # TypeScript types
├── core/
│   ├── rbac.ts        # Main RBAC class
│   └── errors.ts      # RBACError class
├── presets/
│   └── index.ts       # basic, saas, enterprise presets
└── middleware/
    ├── express.ts     # Express middleware (TODO)
    └── react.tsx      # React components (TODO)
```

## Key Concepts

- **Roles**: User roles (owner, admin, member, viewer)
- **Hierarchy**: Role inheritance (owner inherits admin permissions)
- **Permissions**: Named actions (project:create, user:delete)
- **Scopes**: Resource-level permissions (project:123)

## Spec Reference

Full specification: https://github.com/teenne/coordination/blob/main/candidates/shared-rbac.md

## Testing

Tests use Vitest. Run with `npm test`.

Key test scenarios:
- Basic permission checks
- Role hierarchy inheritance
- Scoped permissions
- Error handling
