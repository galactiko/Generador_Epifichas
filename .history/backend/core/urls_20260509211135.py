from django.contrib import admin
from django.urls import path
GuardarCodigoAPIView
from api.views import HealthCheckAPIView, TestConexionSQLAPIView, BuscarPacienteAPIView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("health/", HealthCheckAPIView.as_view()),
    path("test-sql/", TestConexionSQLAPIView.as_view()),
    path("buscar-paciente/", BuscarPacienteAPIView.as_view()),
]
