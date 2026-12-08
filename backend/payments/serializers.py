from rest_framework import serializers

from .models import Payment, FeeReminder


class PaymentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Payment
        fields = '__all__'


class FeeReminderSerializer(serializers.ModelSerializer):

    class Meta:
        model = FeeReminder
        fields = '__all__'
        read_only_fields = (
            'id',
            'payment',
            'message',
            'created_at',
            'is_sent',
        )