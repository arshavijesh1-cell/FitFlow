
from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password

from .models import Member


# Member CRUD Serializer
class MemberSerializer(serializers.ModelSerializer):

    class Meta:
        model = Member
        fields = '__all__'
        read_only_fields = ('bmi', 'admission_date')

    def get_fields(self):

        fields = super().get_fields()
        request = self.context.get('request')

        if request and not request.user.is_staff:
            fields['user'].read_only = True
            fields['fee_due_date'].read_only = True

        return fields


# Member Registration Serializer
class RegisterSerializer(serializers.Serializer):

    name = serializers.CharField(max_length=150)
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    age = serializers.IntegerField()
    gender = serializers.CharField(max_length=20)
    weight = serializers.FloatField()
    height = serializers.FloatField()
    current_weight = serializers.FloatField()

    def create(self, validated_data):

        name = validated_data.pop('name')
        password = validated_data.pop('password')

        user = User.objects.create_user(
            username=validated_data.pop('username'),
            email=validated_data.pop('email'),
            first_name=name,
            password=password
        )

        member = Member.objects.create(
            user=user,
            **validated_data
        )

        return member
