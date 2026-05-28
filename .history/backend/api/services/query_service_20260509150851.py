import pyodbc

CONN_STR = (
    "DRIVER={SQL Server};"
    "SERVER=GALACTIKO;"
    "DATABASE=BDManguaSQL;"
    "UID=sa;"
    "PWD=1983Lionheart1983;"
)


def obtener_conexion():
    return pyodbc.connect(CONN_STR)
