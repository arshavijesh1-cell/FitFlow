
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import AnnouncementViewSet, DashboardSummaryView

router = DefaultRouter()

router.register(
    'announcements',
    AnnouncementViewSet,
    basename='announcement'
)

urlpatterns = [
    path('summary/', DashboardSummaryView.as_view(), name='dashboard-summary'),
    path('', include(router.urls)),
]
