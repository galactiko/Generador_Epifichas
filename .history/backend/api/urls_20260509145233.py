from django.urls import path, include
from rest_framework.routers import DefaultRouter
from api.views import UserViewSet, UserActionLogViewSet, HealthCheckAPIView

# from api.views import CustomTokenObtainPairView

router = DefaultRouter()
router.register(r"users", UserViewSet, basename="user")
router.register(r"logs", UserActionLogViewSet, basename="log")

urlpatterns = [
    path("health/", HealthCheckAPIView.as_view(), name="health_check"),
    path("", include(router.urls)),
    # path('api/token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
]
