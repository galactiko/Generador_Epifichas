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
    # RUTAS
    # ======================================================

    template_path = os.path.join("templates", "FORMATO_EPIFICHA.docx")

    output_path = os.path.join(
        "output", f"EPIFICHA_{contexto.get('NoExpedienteClinico')}.docx"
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

    return output_path

    # ======================================================
    # GENERAR PDF
    # ======================================================

    pdf_path = output_path.replace(".docx", ".pdf")

    convert(output_path, pdf_path)

    return pdf_path
