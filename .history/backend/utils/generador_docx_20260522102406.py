# ======================================================
# IMPORTACIONES
# ======================================================

from docxtpl import DocxTemplate
from docx2pdf import convert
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

    codigo = contexto.get(
        "codigo_epificha",
        "SIN_CODIGO",
    )

    output_path = os.path.join(
        pdf_folder,
        f"{codigo}.docx",
    )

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
    # GENERAR PDF
    # ======================================================

    pdf_path = output_path.replace(".docx", ".pdf")

    convert(output_path, pdf_path)

    # ======================================================
    # ELIMINAR DOCX TEMPORAL
    # ======================================================

    if os.path.exists(output_path):
        os.remove(output_path)

    # ======================================================
    # RETORNAR PDF
    # ======================================================

    return pdf_path
