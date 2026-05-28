from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import (
    UserSerializer, 
    UserCreateSerializer, 
    UserUpdateSerializer, 
    CustomTokenObtainPairSerializer, 
    UserActionLogSerializer
)
from django.contrib.auth.models import User
from .models import UserActionLog

def get_client_ip_and_device(request):
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0].strip()
    else:
        if request.META.get('HTTP_X_REAL_IP'):
            ip = request.META.get('HTTP_X_REAL_IP')
        else:
            ip = request.META.get('REMOTE_ADDR', 'Desconocida')
    user_agent = request.META.get('HTTP_USER_AGENT', 'Dispositivo desconocido')
    return ip, user_agent

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        if response.status_code == 200:
            ip, device = get_client_ip_and_device(request)
            UserActionLog.objects.create(
                user=request.data.get('username', 'Desconocido'),
                action="Inicio de sesión",
                details=f"El usuario inició sesión exitosamente. [IP: {ip}] [Dispositivo: {device}]"
            )
        return response

class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_staff)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('-date_joined')
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]

    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return UserUpdateSerializer
        return UserSerializer

class UserActionLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = UserActionLog.objects.all()
    serializer_class = UserActionLogSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminUser]

class HealthCheckAPIView(APIView):
    """
    Endpoint simple para verificar que la API está funcionando.
    """
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        return Response({"status": "ok", "message": "API template is running"}, status=status.HTTP_200_OK)
