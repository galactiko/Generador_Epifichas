from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from api.views import (
    HealthCheckAPIView,
    TestConexionSQLAPIView,
    BuscarPacienteAPIView,
    GuardarCodigoAPIView,
    HistorialPacientesAPIView,
    GenerarPDFAPIView,
    HistorialPDFAPIView,
    DashboardAPIView,
)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("health/", HealthCheckAPIView.as_view()),
    path("test-sql/", TestConexionSQLAPIView.as_view()),
    path("buscar-paciente/", BuscarPacienteAPIView.as_view()),
    path("guardar-codigo/", GuardarCodigoAPIView.as_view()),
    path("historial-pacientes/", HistorialPacientesAPIView.as_view()),
    path("generar-pdf/", GenerarPDFAPIView.as_view()),
    path("historial-pdf/", HistorialPDFAPIView.as_view()),
    path("dashboard/", DashboardAPIView.as_view()),
]

urlpatterns += static(
    "/pdfs/",
    document_root="pdfs",
)
