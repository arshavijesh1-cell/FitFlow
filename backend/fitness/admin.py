
from django.contrib import admin
from .models import WorkoutPlan, DietPlan


@admin.register(WorkoutPlan)
class WorkoutPlanAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'member',
        'title',
        'duration',
        'created_at',
    )

    search_fields = ('title', 'member__user__username')


@admin.register(DietPlan)
class DietPlanAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'member',
        'title',
        'daily_calories',
        'created_at',
    )

    search_fields = ('title', 'member__user__username')
