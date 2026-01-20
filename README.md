# @shared/rbac

Role-based access control library with hierarchical roles, permission inheritance, and declarative route protection.

[![npm version](https://img.shields.io/npm/v/@shared/rbac.svg)](https://www.npmjs.com/package/@shared/rbac)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Installation

```bash
# npm
npm install @shared/rbac

# pnpm
pnpm add @shared/rbac

# Python
pip install shared-rbac
```

## Quick Start

### TypeScript

```typescript
import { createRBAC, presets } from '@shared/rbac';

// Use a preset
const rbac = createRBAC(presets.basic);

// Or custom configuration
const rbac = createRBAC({
  roles: ['owner', 'admin', 'member', 'viewer'],
  hierarchy: {
    owner: ['admin'],
    admin: ['member'],
    member: ['viewer'],
  },
  permissions: {
    'project:create': ['owner', 'admin'],
    'project:read': ['owner', 'admin', 'member', 'viewer'],
    'project:update': ['owner', 'admin'],
    'project:delete': ['owner'],
  },
});

// Check permissions
const user = { id: '1', roles: ['admin'] };
rbac.can(user, 'project:create');     // true
rbac.can(user, 'project:delete');     // false
rbac.authorize(user, 'project:delete'); // throws RBACError
```

### Express Middleware

```typescript
import { rbacMiddleware } from '@shared/rbac/express';

app.use(rbacMiddleware(rbac, { userExtractor: (req) => req.user }));

app.delete('/projects/:id', rbac.require('project:delete'), async (req, res) => {
  // Only owners can reach here
});
```

### React

```tsx
import { RBACProvider, Can, useCan } from '@shared/rbac/react';

<RBACProvider rbac={rbac} user={currentUser}>
  <Can permission="project:delete">
    <DeleteButton />
  </Can>
</RBACProvider>
```

### Python

```python
from shared_rbac import create_rbac, presets

rbac = create_rbac(presets.basic)
rbac.can(user, 'project:delete')  # bool
rbac.authorize(user, 'project:delete')  # raises RBACError
```

## Presets

- `basic` - owner/admin/member/viewer hierarchy
- `saas` - Multi-tenant organization roles
- `enterprise` - Department/project scoped roles

## API Reference

See [API Documentation](https://github.com/teenne/shared-rbac/wiki/API) for full details.

## License

MIT
