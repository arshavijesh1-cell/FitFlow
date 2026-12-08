
from django.db import models
from members.models import Member


class WorkoutPlan(models.Model):

    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='workout_plans'
    )

    title = models.CharField(max_length=100)
    description = models.TextField()
    duration = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class DietPlan(models.Model):

    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='diet_plans'
    )

    title = models.CharField(max_length=100)
    description = models.TextField()
    daily_calories = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class CalorieTracker(models.Model):

    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='calorie_records'
    )

    food_name = models.CharField(max_length=100)
    calories = models.IntegerField()
    date = models.DateField(auto_now_add=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.member.user.username} - {self.food_name}"
