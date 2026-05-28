# =========================================================
# IMPORTACIONES
# =========================================================

from rest_framework.views import APIView
from rest_framework.response import Response
from django.http import FileResponse
from reportlab.pdfgen import canvas
from docxtpl import DocxTemplate
from utils.generador_docx import generar_docx
from django.conf import settings
import os
import io
from .services.query_maestra import obtener_query_maestra
from .services.query_service import obtener_conexion
from .models import HistorialGeneracionPDF
from utils.historial_json import (
    guardar_historial,
    leer_historial,
)
from .models import Paciente

# =========================================================
# HEALTH CHECK
# =========================================================


class HealthCheckAPIView(APIView):

    def get(self, request):

        return Response({"status": "ok", "message": "API funcionando correctamente"})


# =========================================================
# TEST CONEXIÓN SQL SERVER
# =========================================================


class TestConexionSQLAPIView(APIView):

    def get(self, request):

        try:

            # =============================================
            # CONEXIÓN
            # =============================================

            conn = obtener_conexion()

            cursor = conn.cursor()

            # =============================================
            # CONSULTA TEST
            # =============================================

            cursor.execute("SELECT @@VERSION")

            row = cursor.fetchone()

            conn.close()

            # =============================================
            # VALIDACIÓN
            # =============================================

            if row is None:

                return Response(
                    {"status": "error", "message": "No se obtuvo respuesta SQL"}
                )

            # =============================================
            # RESPUESTA
            # =============================================

            return Response({"status": "ok", "sql_server": str(row[0])})

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


# =========================================================
# BUSCAR PACIENTE
# =========================================================


class BuscarPacienteAPIView(APIView):

    def get(self, request):

        try:

            # =============================================
            # PARÁMETROS
            # =============================================

            nhc = request.GET.get("nhc")

            fecha_inicio = request.GET.get("fecha_inicio", "1980-01-01")

            fecha_fin = request.GET.get("fecha_fin", "2099-12-31")

            # =============================================
            # VALIDAR NHC
            # =============================================

            if not nhc:

                return Response({"status": "error", "message": "Debe enviar un NHC"})

            # =============================================
            # CONEXIÓN SQL SERVER
            # =============================================

            conn = obtener_conexion()

            cursor = conn.cursor()

            # =============================================
            # GENERAR QUERY
            # =============================================

            query = obtener_query_maestra([nhc], fecha_inicio, fecha_fin)

            # =============================================
            # EJECUTAR QUERY
            # =============================================

            cursor.execute(query)

            columns = [col[0] for col in cursor.description]

            rows = cursor.fetchall()

            resultados = []

            # =============================================
            # RECORRER RESULTADOS
            # =============================================

            for row in rows:

                # =========================================
                # CONVERTIR FILA A DICCIONARIO
                # =========================================

                datos = {
                    col: str(val) if val is not None else ""
                    for col, val in zip(columns, row)
                }

                # =========================================
                # BUSCAR EN SQLITE LOCAL
                # =========================================

                paciente_local = Paciente.objects.filter(
                    nhc=datos.get("NoExpedienteClinico")
                ).first()

                # =========================================
                # RECUPERAR CÓDIGO EPIFICHA
                # =========================================

                if paciente_local:

                    datos["codigo_epificha"] = paciente_local.codigo_epificha or ""

                else:

                    datos["codigo_epificha"] = ""

                # =========================================
                # VALIDAR ESTADO
                # =========================================

                datos["estado_epificha"] = (
                    "COMPLETA"
                    if (
                        datos.get("CD4")
                        and datos.get("CV")
                        and datos.get("codigo_epificha")
                    )
                    else "PENDIENTE"
                )

                # =========================================
                # AGREGAR A RESULTADOS
                # =========================================

                resultados.append(datos)

            # =============================================
            # CERRAR CONEXIÓN
            # =============================================

            conn.close()

            # =============================================
            # RESPUESTA FINAL
            # =============================================

            return Response(
                {"status": "ok", "cantidad": len(resultados), "resultados": resultados}
            )

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


# =========================================================
# GUARDAR CÓDIGO EPIFICHA
# =========================================================


class GuardarCodigoAPIView(APIView):

    def post(self, request):

        try:

            # =============================================
            # OBTENER DATOS
            # =============================================

            nhc = request.data.get("nhc")

            codigo = request.data.get("codigo_epificha")

            # =============================================
            # BUSCAR O CREAR PACIENTE
            # =============================================

            paciente, creado = Paciente.objects.get_or_create(nhc=nhc)

            # =============================================
            # GUARDAR CÓDIGO
            # =============================================

            paciente.codigo_epificha = codigo

            paciente.save()

            # =============================================
            # RESPUESTA
            # =============================================

            return Response(
                {"status": "ok", "message": "Código guardado correctamente"}
            )

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


# ======================================================
# HISTORIAL PACIENTES
# ======================================================


class HistorialPacientesAPIView(APIView):

    def get(self, request):

        try:

            pacientes = Paciente.objects.all().order_by("-id")

            resultados = []

            for paciente in pacientes:

                resultados.append(
                    {
                        "nhc": paciente.nhc,
                        "codigo_epificha": paciente.codigo_epificha,
                    }
                )

            return Response({"status": "ok", "resultados": resultados})

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


# ======================================================
# GENERAR PDF
# ======================================================


class GenerarPDFAPIView(APIView):

    def get(self, request):

        try:

            nhc = request.GET.get("nhc")
            estado = request.GET.get("estado", "")

            cd4 = request.GET.get("cd4", "")

            cv = request.GET.get("cv", "")

            codigo_epificha = request.GET.get("codigo_epificha", "")

            # ======================================================
            # GUARDAR HISTORIAL
            # ======================================================

            HistorialGeneracionPDF.objects.create(
                nhc=nhc,
                estado_epificha=estado,
                cd4=cd4,
                cv=cv,
                codigo_epificha=codigo_epificha,
            )
            # ======================================================
            # CONTEXTO TEMPLATE
            # ======================================================

            # ======================================================
            # BUSCAR PACIENTE COMPLETO
            # ======================================================

            conn = obtener_conexion()

            cursor = conn.cursor()

            query = obtener_query_maestra([nhc], "2020-01-01", "2030-12-31")

            cursor.execute(query)

            columns = [col[0] for col in cursor.description]

            row = cursor.fetchone()

            if not row:

                return Response(
                    {"status": "error", "message": "Paciente no encontrado"}
                )

            # ======================================================
            # CREAR CONTEXTO DINÁMICO
            # ======================================================

            contexto = {
                col: str(val) if val is not None else ""
                for col, val in zip(columns, row)
            }

            # ======================================================
            # AGREGAR CÓDIGO EPIFICHA
            # ======================================================

            contexto["CodigoEpificha"] = codigo_epificha
            contexto["codigo_epificha"] = codigo_epificha

            # ======================================================
            # GENERAR DOCX
            # ======================================================

            output_path = generar_docx(contexto)

            # ======================================================
            # DEVOLVER ARCHIVO
            # ======================================================

            return FileResponse(
                open(output_path, "rb"),
                as_attachment=False,
                filename=os.path.basename(output_path),
            )

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


# ======================================================
# HISTORIAL PDF
# ======================================================


class HistorialPDFAPIView(APIView):

    def get(self, request):

        try:

            historial = HistorialGeneracionPDF.objects.all().order_by(
                "-fecha_generacion"
            )

            resultados = []

            for item in historial:

                resultados.append(
                    {
                        "nhc": item.nhc,
                        "fecha_generacion": item.fecha_generacion,
                        "estado_epificha": item.estado_epificha,
                        "cd4": item.cd4,
                        "cv": item.cv,
                        "codigo_epificha": item.codigo_epificha,
                    }
                )

            return Response({"status": "ok", "resultados": resultados})

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


# ======================================================
# DASHBOARD ESTADÍSTICAS
# ======================================================


class DashboardAPIView(APIView):

    def get(self, request):

        try:

            total = HistorialGeneracionPDF.objects.count()

            completas = HistorialGeneracionPDF.objects.filter(
                estado_epificha="COMPLETA"
            ).count()

            pendientes = HistorialGeneracionPDF.objects.filter(
                estado_epificha="PENDIENTE"
            ).count()

            sin_codigo = HistorialGeneracionPDF.objects.filter(
                codigo_epificha=""
            ).count()

            return Response(
                {
                    "status": "ok",
                    "total": total,
                    "completas": completas,
                    "pendientes": pendientes,
                    "sin_codigo": sin_codigo,
                }
            )

        except Exception as e:

            return Response({"status": "error", "message": str(e)})
