
from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOrOwnMember(BasePermission):

    def has_permission(self, request, view):

        if not request.user or not request.user.is_authenticated:
            return False

        # Only Admin can create Member records
        if view.action == 'create':
            return request.user.is_staff

        return True

    def has_object_permission(self, request, view, obj):

        if request.user.is_staff:
            return True

        # Members can access only their own profile
        if obj.user != request.user:
            return False

        # Members can view and update their own profile
        if request.method in SAFE_METHODS:
            return True

        if request.method in ['PUT', 'PATCH']:
            return True

        # Members cannot delete their profile
        return False
