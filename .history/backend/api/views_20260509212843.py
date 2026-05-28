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



