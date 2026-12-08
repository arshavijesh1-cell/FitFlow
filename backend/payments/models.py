
from django.db import models
from memberships.models import MemberMembership


class Payment(models.Model):

    PAYMENT_STATUS = [
        ('Paid', 'Paid'),
        ('Pending', 'Pending'),
        ('Overdue', 'Overdue'),
    ]

    PAYMENT_METHOD = [
        ('Cash', 'Cash'),
        ('UPI', 'UPI'),
        ('Card', 'Card'),
        ('Online', 'Online'),
    ]

    membership = models.ForeignKey(
        MemberMembership,
        on_delete=models.CASCADE,
        related_name='payments'
    )

    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    payment_date = models.DateField(null=True, blank=True)

    due_date = models.DateField()

    payment_method = models.CharField(
        max_length=20,
        choices=PAYMENT_METHOD,
        default='Cash'
    )

    status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS,
        default='Pending'
    )

    transaction_id = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.membership.member.user.username} - {self.status}"

class FeeReminder(models.Model):

    payment = models.ForeignKey(
        Payment,
        on_delete=models.CASCADE,
        related_name='reminders'
    )

    message = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    is_sent = models.BooleanField(default=False)

    def __str__(self):
        return f"Reminder - {self.payment.membership.member.user.username}"