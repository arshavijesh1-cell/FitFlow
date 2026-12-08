
from django.db import models
from django.contrib.auth.models import User


class Member(models.Model):

    user = models.OneToOneField(User, on_delete=models.CASCADE)

    age = models.IntegerField()
    gender = models.CharField(max_length=20)

    weight = models.FloatField()
    height = models.FloatField()
    current_weight = models.FloatField()

    bmi = models.FloatField(null=True, blank=True)

    admission_date = models.DateField(auto_now_add=True)
    fee_due_date = models.DateField(null=True, blank=True)

    def save(self, *args, **kwargs):

        if self.height > 0:
            height_in_meter = self.height / 100

            self.bmi = round(
                self.current_weight / (height_in_meter ** 2), 2
            )

        super().save(*args, **kwargs)

    def __str__(self):
        return self.user.username
