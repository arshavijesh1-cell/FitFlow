
from datetime import timedelta

from django.utils.timezone import localdate

from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Payment, FeeReminder
from .serializers import PaymentSerializer, FeeReminderSerializer


# Payment API
class PaymentViewSet(viewsets.ModelViewSet):

    serializer_class = PaymentSerializer

    def get_queryset(self):

        if self.request.user.is_staff:
            return Payment.objects.all()

        return Payment.objects.filter(
            membership__member__user=self.request.user
        )

    def get_permissions(self):

        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.IsAuthenticated()]

        return [permissions.IsAdminUser()]


# Fee Reminder API
class FeeReminderViewSet(viewsets.ReadOnlyModelViewSet):

    serializer_class = FeeReminderSerializer

    def get_queryset(self):

        if self.request.user.is_staff:
            return FeeReminder.objects.all()

        return FeeReminder.objects.filter(
            payment__membership__member__user=self.request.user
        )

    def get_permissions(self):

        if self.action == 'generate_reminders':
            return [permissions.IsAdminUser()]

        return [permissions.IsAuthenticated()]

    @action(detail=False, methods=['post'])
    def generate_reminders(self, request):

        today = localdate()
        next_seven_days = today + timedelta(days=7)

        payments = Payment.objects.filter(
            status__in=['Pending', 'Overdue'],
            due_date__lte=next_seven_days
        )

        created_count = 0

        for payment in payments:

            if not FeeReminder.objects.filter(
                payment=payment
            ).exists():

                member_name = payment.membership.member.user.first_name

                reminder = (
                    f"Hello {member_name}! Your gym membership fee "
                    f"of Rs. {payment.amount} is due on "
                    f"{payment.due_date}. Please complete your payment."
                )

                FeeReminder.objects.create(
                    payment=payment,
                    message=reminder
                )

                created_count += 1

        return Response({

            "message": "Fee reminders generated successfully!",
            "reminders_created": created_count
        })
