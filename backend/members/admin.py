
from django.contrib import admin
from .models import Member


@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'age',
        'gender',
        'weight',
        'height',
        'current_weight',
        'bmi',
        'admission_date',
        'fee_due_date',
    )

    search_fields = ('user__username', 'user__email')
    list_filter = ('gender', 'admission_date')
