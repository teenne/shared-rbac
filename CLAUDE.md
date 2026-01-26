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

## Recommended Plugins

Install these Claude Code plugins for optimal development experience:

```bash
# oh-my-claudecode - Multi-agent orchestration (27 agents, 28 skills)
/plugin marketplace add https://github.com/Yeachan-Heo/oh-my-claudecode
/plugin install oh-my-claudecode
/oh-my-claudecode:omc-setup

# frontend-design - Production-grade UI/UX (official Anthropic plugin)
/plugin marketplace add anthropics/claude-code
/plugin install frontend-design@claude-code-plugins
```
