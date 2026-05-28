# ======================================================
# IMPORTACIONES
# ======================================================

import json
import os
from datetime import datetime

# ======================================================
# RUTA HISTORIAL
# ======================================================

BASE_DIR = os.path.dirname(os.path.dirname(__file__))

HISTORIAL_PATH = os.path.join(
    BASE_DIR,
    "data",
    "historial.json",
)
print(HISTORIAL_PATH)
# ======================================================
# LEER HISTORIAL
# ======================================================


def leer_historial():

    if not os.path.exists(HISTORIAL_PATH):

        return []

    with open(HISTORIAL_PATH, "r", encoding="utf-8") as file:

        return json.load(file)


# ======================================================
# GUARDAR HISTORIAL
# ======================================================


def guardar_historial(
    nhc,
    codigo_epificha,
):

    historial = leer_historial()

    nuevo_registro = {
        "nhc": nhc,
        "codigo_epificha": codigo_epificha,
        "fecha_generacion": datetime.now().strftime("%d/%m/%Y %I:%M %p"),
    }

    historial.insert(0, nuevo_registro)

    print("RUTA JSON:")
    print(HISTORIAL_PATH)

    print("REGISTRO:")
    print(nuevo_registro)

    with open(HISTORIAL_PATH, "w", encoding="utf-8") as file:

        json.dump(
            historial,
            file,
            ensure_ascii=False,
            indent=4,
        )
