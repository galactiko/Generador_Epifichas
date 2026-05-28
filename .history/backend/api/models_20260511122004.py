from django.db import models


class Paciente(models.Model):
    nhc = models.CharField(max_length=20, unique=True)
    nombre_paciente = models.CharField(max_length=255, null=True, blank=True)

    tiene_prir = models.BooleanField(default=False)
    motivo_prir = models.TextField(null=True, blank=True)
    fecha_prir = models.CharField(max_length=20, null=True, blank=True)
    rita_prir = models.CharField(max_length=20, null=True, blank=True)

    datos_completos = models.TextField(null=True, blank=True)

    ficha_generada = models.BooleanField(default=False)

    codigo_epificha = models.CharField(max_length=50, null=True, blank=True)

    fecha_generacion = models.DateTimeField(auto_now=True)

    def estado(self):
        return "COMPLETA" if self.codigo_epificha else "INCOMPLETA"

    def __str__(self):
        return f"{self.nhc}"

    # ======================================================


# HISTORIAL GENERACIÓN PDF
# ======================================================


class HistorialGeneracionPDF(models.Model):

    nhc = models.CharField(max_length=50)

    fecha_generacion = models.DateTimeField(auto_now_add=True)

    estado_epificha = models.CharField(max_length=50)

    cd4 = models.CharField(max_length=100, blank=True, null=True)

    cv = models.CharField(max_length=100, blank=True, null=True)

    codigo_epificha = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):

        return f"{self.nhc} - {self.fecha_generacion}"
