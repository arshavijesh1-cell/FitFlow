
from rest_framework import viewsets, permissions
from rest_framework.views import APIView
from rest_framework.response import Response

from django.db.models import Sum
from django.utils.timezone import localdate

from members.models import Member
from memberships.models import MemberMembership
from payments.models import Payment

from .models import Announcement
from .serializers import AnnouncementSerializer


class AnnouncementViewSet(viewsets.ModelViewSet):

    serializer_class = AnnouncementSerializer

    def get_queryset(self):
        if self.request.user.is_staff:
            return Announcement.objects.all()

        return Announcement.objects.filter(is_active=True)

    def get_permissions(self):
        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.IsAuthenticated()]

        return [permissions.IsAdminUser()]


class DashboardSummaryView(APIView):

    permission_classes = [permissions.IsAdminUser]

    def get(self, request):

        today = localdate()

        total_members = Member.objects.count()

        active_memberships = MemberMembership.objects.filter(
            is_active=True,
            end_date__gte=today
        ).count()

        total_payments = Payment.objects.count()

        pending_payments = Payment.objects.filter(
            status='Pending'
        ).count()

        total_revenue = Payment.objects.filter(
            status='Paid'
        ).aggregate(
            total=Sum('amount')
        )['total'] or 0

        return Response({
            "total_members": total_members,
            "active_memberships": active_memberships,
            "total_payments": total_payments,
            "pending_payments": pending_payments,
            "total_revenue": total_revenue
        })
