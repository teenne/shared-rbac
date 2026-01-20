"""Core RBAC implementation."""

from dataclasses import dataclass, field
from typing import Optional


@dataclass
class RBACUser:
    """User with roles for permission checking."""

    id: str
    roles: list[str]
    scopes: dict[str, list[str]] = field(default_factory=dict)


@dataclass
class RBACConfig:
    """RBAC configuration."""

    roles: list[str]
    permissions: dict[str, list[str]]
    hierarchy: dict[str, list[str]] = field(default_factory=dict)
    scoped: bool = False


class RBACError(Exception):
    """Error thrown when authorization fails."""

    def __init__(self, message: str, permission: str, user: RBACUser) -> None:
        super().__init__(message)
        self.permission = permission
        self.user = user


class RBAC:
    """RBAC instance for permission checking."""

    def __init__(self, config: RBACConfig) -> None:
        self._config = config
        self._inherited_roles = self._build_inherited_roles()

    def _build_inherited_roles(self) -> dict[str, set[str]]:
        """Build a map of all inherited roles for each role."""
        inherited: dict[str, set[str]] = {}

        def collect(role: str, visited: set[str]) -> set[str]:
            if role in visited:
                return set()
            visited.add(role)

            result: set[str] = set()
            children = self._config.hierarchy.get(role, [])

            for child in children:
                result.add(child)
                result.update(collect(child, visited))

            return result

        for role in self._config.roles:
            inherited[role] = collect(role, set())

        return inherited

    def get_effective_roles(self, user: RBACUser) -> list[str]:
        """Get all effective roles for a user (including inherited)."""
        effective: set[str] = set()

        for role in user.roles:
            effective.add(role)
            inherited = self._inherited_roles.get(role, set())
            effective.update(inherited)

        return list(effective)

    def can(
        self, user: RBACUser, permission: str, scope: Optional[str] = None
    ) -> bool:
        """Check if user has permission."""
        user_roles = list(user.roles)
        if scope and scope in user.scopes:
            user_roles.extend(user.scopes[scope])

        temp_user = RBACUser(id=user.id, roles=user_roles, scopes=user.scopes)
        effective_roles = self.get_effective_roles(temp_user)
        allowed_roles = self._config.permissions.get(permission, [])

        return any(role in allowed_roles for role in effective_roles)

    def cannot(
        self, user: RBACUser, permission: str, scope: Optional[str] = None
    ) -> bool:
        """Check if user does not have permission."""
        return not self.can(user, permission, scope)

    def authorize(
        self, user: RBACUser, permission: str, scope: Optional[str] = None
    ) -> None:
        """Authorize user - raises RBACError if denied."""
        if self.cannot(user, permission, scope):
            raise RBACError(
                f"User {user.id} lacks permission: {permission}",
                permission,
                user,
            )

    def has_role(self, user: RBACUser, role: str) -> bool:
        """Check if user has a specific role."""
        return role in self.get_effective_roles(user)

    def has_any_role(self, user: RBACUser, roles: list[str]) -> bool:
        """Check if user has any of the specified roles."""
        effective = self.get_effective_roles(user)
        return any(role in effective for role in roles)

    def get_permissions(self, user: RBACUser) -> list[str]:
        """Get all permissions for a user (including inherited)."""
        effective = self.get_effective_roles(user)
        user_permissions: list[str] = []

        for permission, allowed_roles in self._config.permissions.items():
            if any(role in allowed_roles for role in effective):
                user_permissions.append(permission)

        return user_permissions


def create_rbac(config: RBACConfig) -> RBAC:
    """Create an RBAC instance with the given configuration."""
    return RBAC(config)
