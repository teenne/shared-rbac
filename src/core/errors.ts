import type { Permission, RBACUser } from '../types';

/**
 * Error thrown when authorization fails
 */
export class RBACError extends Error {
  readonly permission: Permission;
  readonly user: RBACUser;

  constructor(message: string, permission: Permission, user: RBACUser) {
    super(message);
    this.name = 'RBACError';
    this.permission = permission;
    this.user = user;
  }
}
