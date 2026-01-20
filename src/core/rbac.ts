import type { RBAC, RBACConfig, RBACUser, Permission, Role } from '../types';
import { RBACError } from './errors';

/**
 * Create an RBAC instance with the given configuration
 */
export function createRBAC(config: RBACConfig): RBAC {
  const { roles, hierarchy = {}, permissions } = config;

  // Build inherited roles map
  const inheritedRoles = buildInheritedRoles(roles, hierarchy);

  function getEffectiveRoles(user: RBACUser): Role[] {
    const effective = new Set<Role>();
    for (const role of user.roles) {
      effective.add(role);
      const inherited = inheritedRoles.get(role);
      if (inherited) {
        for (const r of inherited) {
          effective.add(r);
        }
      }
    }
    return Array.from(effective);
  }

  function can(user: RBACUser, permission: Permission, scope?: string): boolean {
    const userRoles = scope && user.scopes?.[scope]
      ? [...user.roles, ...user.scopes[scope]]
      : user.roles;

    const effectiveRoles = getEffectiveRoles({ ...user, roles: userRoles });
    const allowedRoles = permissions[permission] ?? [];

    return effectiveRoles.some((role) => allowedRoles.includes(role));
  }

  function cannot(user: RBACUser, permission: Permission, scope?: string): boolean {
    return !can(user, permission, scope);
  }

  function authorize(user: RBACUser, permission: Permission, scope?: string): void {
    if (cannot(user, permission, scope)) {
      throw new RBACError(
        `User ${user.id} lacks permission: ${permission}`,
        permission,
        user
      );
    }
  }

  function hasRole(user: RBACUser, role: Role): boolean {
    return getEffectiveRoles(user).includes(role);
  }

  function hasAnyRole(user: RBACUser, targetRoles: Role[]): boolean {
    const effective = getEffectiveRoles(user);
    return targetRoles.some((role) => effective.includes(role));
  }

  function getPermissions(user: RBACUser): Permission[] {
    const effective = getEffectiveRoles(user);
    const userPermissions: Permission[] = [];

    for (const [permission, allowedRoles] of Object.entries(permissions)) {
      if (effective.some((role) => allowedRoles.includes(role))) {
        userPermissions.push(permission);
      }
    }

    return userPermissions;
  }

  // Middleware factories (placeholder - implemented in /express)
  function require(_permission: Permission): unknown {
    throw new Error('Import from @shared/rbac/express for middleware');
  }

  function requireAll(_permissions: Permission[]): unknown {
    throw new Error('Import from @shared/rbac/express for middleware');
  }

  function requireAny(_permissions: Permission[]): unknown {
    throw new Error('Import from @shared/rbac/express for middleware');
  }

  return {
    can,
    cannot,
    authorize,
    hasRole,
    hasAnyRole,
    getPermissions,
    getEffectiveRoles,
    require,
    requireAll,
    requireAny,
  };
}

/**
 * Build a map of all inherited roles for each role
 */
function buildInheritedRoles(
  roles: Role[],
  hierarchy: Record<Role, Role[]>
): Map<Role, Set<Role>> {
  const inherited = new Map<Role, Set<Role>>();

  function collect(role: Role, visited: Set<Role>): Set<Role> {
    if (visited.has(role)) return new Set();
    visited.add(role);

    const result = new Set<Role>();
    const children = hierarchy[role] ?? [];

    for (const child of children) {
      result.add(child);
      for (const r of collect(child, visited)) {
        result.add(r);
      }
    }

    return result;
  }

  for (const role of roles) {
    inherited.set(role, collect(role, new Set()));
  }

  return inherited;
}
