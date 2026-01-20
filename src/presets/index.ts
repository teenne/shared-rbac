import type { RBACConfig } from '../types';

/**
 * Basic preset: owner/admin/member/viewer hierarchy
 */
export const basic: RBACConfig = {
  roles: ['owner', 'admin', 'member', 'viewer'],
  hierarchy: {
    owner: ['admin'],
    admin: ['member'],
    member: ['viewer'],
  },
  permissions: {
    'resource:create': ['owner', 'admin'],
    'resource:read': ['owner', 'admin', 'member', 'viewer'],
    'resource:update': ['owner', 'admin'],
    'resource:delete': ['owner'],
    'member:invite': ['owner', 'admin'],
    'member:remove': ['owner'],
    'settings:view': ['owner', 'admin'],
    'settings:edit': ['owner'],
  },
};

/**
 * SaaS preset: Multi-tenant organization roles
 */
export const saas: RBACConfig = {
  roles: ['org_owner', 'org_admin', 'org_member', 'org_viewer'],
  hierarchy: {
    org_owner: ['org_admin'],
    org_admin: ['org_member'],
    org_member: ['org_viewer'],
  },
  scoped: true,
  permissions: {
    'org:manage': ['org_owner'],
    'org:view': ['org_owner', 'org_admin', 'org_member', 'org_viewer'],
    'billing:manage': ['org_owner'],
    'billing:view': ['org_owner', 'org_admin'],
    'team:create': ['org_owner', 'org_admin'],
    'team:manage': ['org_owner', 'org_admin'],
    'team:view': ['org_owner', 'org_admin', 'org_member', 'org_viewer'],
    'project:create': ['org_owner', 'org_admin', 'org_member'],
    'project:manage': ['org_owner', 'org_admin'],
    'project:view': ['org_owner', 'org_admin', 'org_member', 'org_viewer'],
  },
};

/**
 * Enterprise preset: Department/project scoped roles
 */
export const enterprise: RBACConfig = {
  roles: ['super_admin', 'department_head', 'project_manager', 'team_lead', 'member', 'viewer'],
  hierarchy: {
    super_admin: ['department_head'],
    department_head: ['project_manager'],
    project_manager: ['team_lead'],
    team_lead: ['member'],
    member: ['viewer'],
  },
  scoped: true,
  permissions: {
    'system:configure': ['super_admin'],
    'department:create': ['super_admin'],
    'department:manage': ['super_admin', 'department_head'],
    'department:view': ['super_admin', 'department_head', 'project_manager', 'team_lead', 'member', 'viewer'],
    'project:create': ['super_admin', 'department_head', 'project_manager'],
    'project:manage': ['super_admin', 'department_head', 'project_manager'],
    'project:view': ['super_admin', 'department_head', 'project_manager', 'team_lead', 'member', 'viewer'],
    'team:create': ['super_admin', 'department_head', 'project_manager'],
    'team:manage': ['super_admin', 'department_head', 'project_manager', 'team_lead'],
    'team:view': ['super_admin', 'department_head', 'project_manager', 'team_lead', 'member', 'viewer'],
    'task:create': ['super_admin', 'department_head', 'project_manager', 'team_lead', 'member'],
    'task:manage': ['super_admin', 'department_head', 'project_manager', 'team_lead'],
    'task:view': ['super_admin', 'department_head', 'project_manager', 'team_lead', 'member', 'viewer'],
  },
};

export const presets = {
  basic,
  saas,
  enterprise,
};
