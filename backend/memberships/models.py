
from django.db import models
from members.models import Member


class MembershipPlan(models.Model):

    name = models.CharField(max_length=100)
    duration = models.IntegerField()
    fee = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class MemberMembership(models.Model):

    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='memberships'
    )

    plan = models.ForeignKey(
        MembershipPlan,
        on_delete=models.CASCADE
    )

    start_date = models.DateField()
    end_date = models.DateField()

    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.member.user.username} - {self.plan.name}"
