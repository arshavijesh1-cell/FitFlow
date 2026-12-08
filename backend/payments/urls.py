
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import PaymentViewSet, FeeReminderViewSet


router = DefaultRouter()

router.register(
    'payments',
    PaymentViewSet,
    basename='payment'
)

router.register(
    'fee-reminders',
    FeeReminderViewSet,
    basename='fee-reminder'
)


urlpatterns = [
    path('', include(router.urls)),
]
