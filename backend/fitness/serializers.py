
from rest_framework import serializers

from .models import (
    WorkoutPlan,
    DietPlan,
    CalorieTracker
)


class WorkoutPlanSerializer(serializers.ModelSerializer):

    class Meta:
        model = WorkoutPlan
        fields = '__all__'


class DietPlanSerializer(serializers.ModelSerializer):

    class Meta:
        model = DietPlan
        fields = '__all__'


class CalorieTrackerSerializer(serializers.ModelSerializer):

    class Meta:
        model = CalorieTracker
        fields = '__all__'

        read_only_fields = ('date', 'created_at')

        extra_kwargs = {
            'member': {'required': False}
        }
