
from django.contrib import admin
from .models import Payment, FeeReminder


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'membership',
        'amount',
        'payment_date',
        'due_date',
        'payment_method',
        'status',
    )

    list_filter = ('status', 'payment_method')
    search_fields = ('transaction_id',)


@admin.register(FeeReminder)
class FeeReminderAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'payment',
        'message',
        'created_at',
        'is_sent',
    )

    list_filter = ('is_sent',)
    search_fields = ('message',)
