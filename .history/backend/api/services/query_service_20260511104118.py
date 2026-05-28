# =========================================================
# CONEXIÓN SQL SERVER
# =========================================================

import pyodbc


def obtener_conexion():

    conexion = pyodbc.connect(
        "DRIVER={SQL Server};"
        "SERVER=192.168.1.197;"
        "DATABASE=BDManguaSQL;"
        "UID=ampinto;"
        "PWD=AlejandroMon19;"
    )

    return conexion
