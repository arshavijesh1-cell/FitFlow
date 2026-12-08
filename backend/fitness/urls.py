
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    WorkoutPlanViewSet,
    DietPlanViewSet,
    CalorieTrackerViewSet
)

router = DefaultRouter()

router.register(
    'workout-plans',
    WorkoutPlanViewSet,
    basename='workout-plan'
)

router.register(
    'diet-plans',
    DietPlanViewSet,
    basename='diet-plan'
)

router.register(
    'calorie-tracker',
    CalorieTrackerViewSet,
    basename='calorie-tracker'
)

urlpatterns = [
    path('', include(router.urls)),
]
