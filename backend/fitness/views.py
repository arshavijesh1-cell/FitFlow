
from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from django.db.models import Sum
from django.utils.timezone import localdate

from members.models import Member

from .models import (
    WorkoutPlan,
    DietPlan,
    CalorieTracker
)

from .serializers import (
    WorkoutPlanSerializer,
    DietPlanSerializer,
    CalorieTrackerSerializer
)


# Workout Plan API
class WorkoutPlanViewSet(viewsets.ModelViewSet):

    serializer_class = WorkoutPlanSerializer

    def get_queryset(self):

        if self.request.user.is_staff:
            return WorkoutPlan.objects.all()

        return WorkoutPlan.objects.filter(
            member__user=self.request.user
        )

    def get_permissions(self):

        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.IsAuthenticated()]

        return [permissions.IsAdminUser()]


# Diet Plan API
class DietPlanViewSet(viewsets.ModelViewSet):

    serializer_class = DietPlanSerializer

    def get_queryset(self):

        if self.request.user.is_staff:
            return DietPlan.objects.all()

        return DietPlan.objects.filter(
            member__user=self.request.user
        )

    def get_permissions(self):

        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.IsAuthenticated()]

        return [permissions.IsAdminUser()]


# Calorie Tracker API
class CalorieTrackerViewSet(viewsets.ModelViewSet):

    serializer_class = CalorieTrackerSerializer

    def get_queryset(self):

        if self.request.user.is_staff:
            return CalorieTracker.objects.all()

        return CalorieTracker.objects.filter(
            member__user=self.request.user
        )

    def get_permissions(self):

        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):

        if self.request.user.is_staff:
            serializer.save()

        else:
            member = Member.objects.get(
                user=self.request.user
            )

            serializer.save(member=member)

    def perform_update(self, serializer):

        if self.request.user.is_staff:
            serializer.save()

        else:
            member = Member.objects.get(
                user=self.request.user
            )

            serializer.save(member=member)

    # Daily Calorie Total API
    @action(detail=False, methods=['get'])
    def daily_total(self, request):

        today = localdate()

        total = self.get_queryset().filter(
            date=today
        ).aggregate(
            total_calories=Sum('calories')
        )['total_calories'] or 0

        return Response({
            "date": today,
            "total_calories": total
        })
