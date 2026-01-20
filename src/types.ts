/**
 * A role identifier (e.g., 'admin', 'member', 'viewer')
 */
export type Role = string;

/**
 * A permission identifier (e.g., 'project:create', 'user:delete')
 */
export type Permission = string;

/**
 * Role hierarchy mapping - each role inherits permissions from its children
 * Example: { owner: ['admin'], admin: ['member'] }
 */
export type RoleHierarchy = Record<Role, Role[]>;

/**
 * Permission mapping - which roles have which permissions
 */
export type PermissionMap = Record<Permission, Role[]>;

/**
 * User with roles for permission checking
 */
export interface RBACUser {
  id: string;
  roles: Role[];
  /**
   * Optional scoped permissions for resource-level access control
   * Example: { 'project:123': ['admin'], 'project:456': ['viewer'] }
   */
  scopes?: Record<string, Role[]>;
}

/**
 * RBAC configuration
 */
export interface RBACConfig {
  /** All available roles */
  roles: Role[];
  /** Role inheritance hierarchy */
  hierarchy?: RoleHierarchy;
  /** Permission to role mappings */
  permissions: PermissionMap;
  /** Enable scoped permission checking */
  scoped?: boolean;
}

/**
 * RBAC instance interface
 */
export interface RBAC {
  /** Check if user has permission */
  can(user: RBACUser, permission: Permission, scope?: string): boolean;

  /** Check if user does not have permission */
  cannot(user: RBACUser, permission: Permission, scope?: string): boolean;

  /** Authorize user - throws RBACError if denied */
  authorize(user: RBACUser, permission: Permission, scope?: string): void;

  /** Check if user has a specific role */
  hasRole(user: RBACUser, role: Role): boolean;

  /** Check if user has any of the specified roles */
  hasAnyRole(user: RBACUser, roles: Role[]): boolean;

  /** Get all permissions for a user (including inherited) */
  getPermissions(user: RBACUser): Permission[];

  /** Get all effective roles for a user (including inherited) */
  getEffectiveRoles(user: RBACUser): Role[];

  /** Express middleware: require permission */
  require(permission: Permission): unknown;

  /** Express middleware: require all permissions */
  requireAll(permissions: Permission[]): unknown;

  /** Express middleware: require any permission */
  requireAny(permissions: Permission[]): unknown;
}
