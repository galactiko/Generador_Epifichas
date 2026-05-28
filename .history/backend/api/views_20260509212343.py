from rest_framework.views import APIView
from rest_framework.response import Response
from .services.query_maestra import obtener_query_maestra
from .services.query_service import obtener_conexion
from .models import Paciente


class HealthCheckAPIView(APIView):

    def get(self, request):
        return Response({"status": "ok", "message": "API funcionando correctamente"})


class TestConexionSQLAPIView(APIView):

    def get(self, request):

        try:
            conn = obtener_conexion()

            cursor = conn.cursor()

            cursor.execute("SELECT @@VERSION")

            row = cursor.fetchone()

            conn.close()

            if row is None:
                return Response(
                    {"status": "error", "message": "No se obtuvo respuesta SQL"}
                )

            return Response({"status": "ok", "sql_server": str(row[0])})

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


class BuscarPacienteAPIView(APIView):

    def get(self, request):

        try:

            nhc = request.GET.get("nhc")
            fecha_inicio = request.GET.get("fecha_inicio")
            fecha_fin = request.GET.get("fecha_fin")

            if not nhc:
                return Response({"status": "error", "message": "Debe enviar un NHC"})

            conn = obtener_conexion()

            cursor = conn.cursor()

            query = obtener_query_maestra([nhc], fecha_inicio, fecha_fin)

            cursor.execute(query)

            columns = [col[0] for col in cursor.description]

            rows = cursor.fetchall()

            resultados = []

            for row in rows:

                for row in rows:

    datos = {
        col: str(val) if val is not None else ""
        for col, val in zip(columns, row)
    }

    # ======================================================
    # BUSCAR PACIENTE EN SQLITE LOCAL
    # ======================================================

    paciente_local = Paciente.objects.filter(
        nhc=datos.get("NoExpedienteClinico")
    ).first()

    # ======================================================
    # AGREGAR DATOS LOCALES
    # ======================================================

    if paciente_local:

        datos["codigo_epificha"] = (
            paciente_local.codigo_epificha or ""
        )

    else:

        datos["codigo_epificha"] = ""

    # ======================================================
    # VALIDAR ESTADO
    # ======================================================

    datos["estado_epificha"] = (
        "COMPLETA"
        if (
            datos.get("CD4")
            and datos.get("CV")
            and datos.get("codigo_epificha")
        )
        else "PENDIENTE"
    )

                    resultados.append(datos)

            conn.close()

            return Response(
                {"status": "ok", "cantidad": len(resultados), "resultados": resultados}
            )

        except Exception as e:

            return Response({"status": "error", "message": str(e)})


class GuardarCodigoAPIView(APIView):

    def post(self, request):

        try:

            nhc = request.data.get("nhc")
            codigo = request.data.get("codigo_epificha")

            paciente, creado = Paciente.objects.get_or_create(nhc=nhc)

            paciente.codigo_epificha = codigo

            paciente.save()

            return Response(
                {"status": "ok", "message": "Código guardado correctamente"}
            )

        except Exception as e:

            return Response({"status": "error", "message": str(e)})
