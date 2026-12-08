
from rest_framework import viewsets, permissions

from .models import MembershipPlan, MemberMembership
from .serializers import (
    MembershipPlanSerializer,
    MemberMembershipSerializer
)


# Membership Plan API
class MembershipPlanViewSet(viewsets.ModelViewSet):

    queryset = MembershipPlan.objects.all()
    serializer_class = MembershipPlanSerializer

    def get_permissions(self):

        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.IsAuthenticated()]

        return [permissions.IsAdminUser()]


# Member Membership API
class MemberMembershipViewSet(viewsets.ModelViewSet):

    serializer_class = MemberMembershipSerializer

    def get_queryset(self):

        if self.request.user.is_staff:
            return MemberMembership.objects.all()

        return MemberMembership.objects.filter(
            member__user=self.request.user
        )

    def get_permissions(self):

        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.IsAuthenticated()]

        return [permissions.IsAdminUser()]
