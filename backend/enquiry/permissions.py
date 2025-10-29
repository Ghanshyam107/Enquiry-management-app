# enquiry/permissions.py
from rest_framework import permissions

class IsAdminForDelete(permissions.BasePermission):
    """
    Allow anyone to list/create/retrieve/update (safe for this task),
    but only allow users with is_staff=True to DELETE.
    """
    def has_permission(self, request, view):
        # If method is DELETE, require staff user
        if request.method == "DELETE":
            return bool(request.user and request.user.is_authenticated and request.user.is_staff)
        # For other methods allow (you can tighten later)
        return True
