"""
@shared/rbac - Role-based access control library

Example usage:
    from shared_rbac import create_rbac, presets

    rbac = create_rbac(presets.basic)
    rbac.can(user, 'project:delete')
"""

from .rbac import create_rbac, RBAC, RBACConfig, RBACUser, RBACError
from . import presets

__all__ = [
    "create_rbac",
    "RBAC",
    "RBACConfig",
    "RBACUser",
    "RBACError",
    "presets",
]
