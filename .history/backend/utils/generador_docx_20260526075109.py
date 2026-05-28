# ======================================================
# IMPORTACIONES
# ======================================================

import subprocess
from docxtpl import DocxTemplate
import os

# ======================================================
# FUNCIÓN GENERAR DOCX
# ======================================================


def generar_docx(contexto):

    # ======================================================
    # RUTAS TEMPLATE
    # ======================================================

    template_path = os.path.join(
        "templates",
        "FORMATO_EPIFICHA.docx",
    )

    # ======================================================
    # CARPETA PDFS
    # ======================================================

    pdf_folder = "pdfs"

    os.makedirs(pdf_folder, exist_ok=True)

    # ======================================================
    # NOMBRE ARCHIVO
    # ======================================================

    nhc = contexto.get(
        "NoExpedienteClinico",
        "SIN_NHC",
    )

    output_path = os.path.join(
        pdf_folder,
        f"{nhc}.docx",
    )

    # ======================================================
    # PDF PATH
    # ======================================================

    pdf_path = output_path.replace(".docx", ".pdf")

    # ======================================================
    # CARGAR TEMPLATE
    # ======================================================

    doc = DocxTemplate(template_path)

    # ======================================================
    # RENDERIZAR VARIABLES
    # ======================================================

    doc.render(contexto)

    # ======================================================
    # GUARDAR DOCX FINAL
    # ======================================================

    doc.save(output_path)

    # ======================================================
    # CONVERTIR A PDF
    # ======================================================

    subprocess.run(
        [
            "libreoffice",
            "--headless",
            "--convert-to",
            "pdf",
            output_path,
            "--outdir",
            pdf_folder,
        ]
    )

    # ======================================================
    # ELIMINAR DOCX TEMPORAL
    # ======================================================

    if os.path.exists(output_path):
        os.remove(output_path)

    # ======================================================
    # RETORNAR PDF
    # ======================================================

    return pdf_path
