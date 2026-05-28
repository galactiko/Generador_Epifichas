# =========================================================
# CONEXIÓN SQL SERVER
# =========================================================

import pyodbc


def obtener_conexion():

    conexion = pyodbc.connect(
        "DRIVER={ODBC Driver 18 for SQL Server};"
        "SERVER=192.168.1.197;"
        "DATABASE=BDManguaSQL;"
        "UID=ampinto;"
        "PWD=AlejandroMon19;"
        "TrustServerCertificate=yes;"
    )

    return conexion
