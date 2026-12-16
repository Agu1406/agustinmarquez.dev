"""Genera docs/clase-pec2-memoria-ejemplo.docx (formato Arial, TOC, pie, fórmulas PNG)."""
from io import BytesIO
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, Cm, RGBColor

OUT = Path(__file__).resolve().parent / "clase-pec2-memoria-ejemplo.docx"
FONT = "Arial"
BODY_PT = 12
H1_PT = 16
H2_PT = 14
H3_PT = 13
FIRST_LINE = Cm(1.25)

FORMULAS_TEX = {
    "R": r"$R = \left(\dfrac{N_{\mathrm{ok}}}{N}\right) \times 100$",
    "PR": r"$PR = \left(\dfrac{B_{\mathrm{re}}}{B_{\mathrm{tot}}}\right) \times 100$",
    "S": r"$S = 1 - \dfrac{F + 0{,}1\cdot H}{F_{\mathrm{max}}}$",
    "R_calc": r"$R = \left(\dfrac{31}{36}\right) \times 100 \approx 86{,}1\,\%$",
}


def _set_run_font(run, size_pt, bold=False):
    run.font.name = FONT
    run._element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    run.font.size = Pt(size_pt)
    run.bold = bold


def _zero_spacing(paragraph):
    pf = paragraph.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(0)
    pf.line_spacing_rule = WD_LINE_SPACING.SINGLE
    pf.line_spacing = 1.0


def add_blank(doc):
    """Hueco manual (equivalente a Enter vacío)."""
    p = doc.add_paragraph()
    _zero_spacing(p)
    run = p.add_run("")
    _set_run_font(run, BODY_PT)
    return p


def add_heading(doc, text, level=1):
    p = doc.add_paragraph()
    _zero_spacing(p)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    size = H1_PT if level == 1 else H2_PT if level == 2 else H3_PT
    # Outline level for TOC
    p.paragraph_format.outline_level = level - 1
    run = p.add_run(text)
    _set_run_font(run, size, bold=True)
    # Mark as heading style so TOC picks it up
    style_name = f"Heading {level}"
    try:
        p.style = doc.styles[style_name]
        # Re-apply after style (styles may reset font)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        _zero_spacing(p)
        for r in p.runs:
            _set_run_font(r, size, bold=True)
    except KeyError:
        pass
    return p


def add_p(doc, text, bold=False, indent=True, center=False):
    p = doc.add_paragraph()
    _zero_spacing(p)
    if center:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.first_line_indent = Cm(0)
    else:
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.first_line_indent = FIRST_LINE if indent else Cm(0)
    run = p.add_run(text)
    _set_run_font(run, BODY_PT, bold=bold)
    return p


def add_bullets(doc, items):
    for item in items:
        p = doc.add_paragraph(item, style="List Bullet")
        _zero_spacing(p)
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.first_line_indent = Cm(0)
        for r in p.runs:
            _set_run_font(r, BODY_PT)
        if not p.runs:
            run = p.add_run(item)
            _set_run_font(run, BODY_PT)


def _set_cell_center(cell):
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    for para in cell.paragraphs:
        para.alignment = WD_ALIGN_PARAGRAPH.CENTER
        _zero_spacing(para)
        for r in para.runs:
            _set_run_font(r, BODY_PT)


def add_table(doc, headers, rows):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        cell.text = h
        for para in cell.paragraphs:
            for run in para.runs:
                run.bold = True
                _set_run_font(run, BODY_PT, bold=True)
        _set_cell_center(cell)
    for r_i, row in enumerate(rows):
        for c_i, val in enumerate(row):
            cell = table.rows[r_i + 1].cells[c_i]
            cell.text = val
            _set_cell_center(cell)
    add_blank(doc)


def render_formula_png(kind: str) -> BytesIO:
    tex = FORMULAS_TEX[kind]
    fig = plt.figure(figsize=(8, 1.1))
    fig.patch.set_facecolor("white")
    fig.text(
        0.5,
        0.5,
        tex,
        fontsize=22,
        ha="center",
        va="center",
        color="#111111",
    )
    buf = BytesIO()
    fig.savefig(
        buf,
        format="png",
        dpi=200,
        bbox_inches="tight",
        pad_inches=0.15,
        facecolor="white",
        edgecolor="none",
    )
    plt.close(fig)
    buf.seek(0)
    return buf


def _set_picture_border(inline_shape, width_pt=1.0):
    """Borde negro sólido alrededor de la imagen (DrawingML)."""
    sp_pr = inline_shape._inline.graphic.graphicData.pic.spPr
    # Quitar ln previo si existe
    for child in list(sp_pr):
        if child.tag == qn("a:ln"):
            sp_pr.remove(child)
    ln = OxmlElement("a:ln")
    ln.set("w", str(int(width_pt * 12700)))  # EMUs
    solid = OxmlElement("a:solidFill")
    srgb = OxmlElement("a:srgbClr")
    srgb.set("val", "000000")
    solid.append(srgb)
    ln.append(solid)
    prst = OxmlElement("a:prstDash")
    prst.set("val", "solid")
    ln.append(prst)
    sp_pr.append(ln)


def add_equation(doc: Document, kind: str) -> None:
    p = doc.add_paragraph()
    _zero_spacing(p)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    run = p.add_run()
    inline = run.add_picture(render_formula_png(kind), width=Cm(12))
    _set_picture_border(inline, width_pt=1.0)


def add_indice(doc: Document) -> None:
    """Índice ya rellenado por el script (sin campo TOC de Word)."""
    add_heading(doc, "Índice", 1)
    add_blank(doc)
    add_bullets(
        doc,
        [
            "1. Identificación y selección de subcaracterísticas",
            "2. Planteamiento del problema",
            "2.1. Empresa",
            "2.2. Herramienta software: LockOut Desk",
            "3. Criticidad de las subcaracterísticas seleccionadas",
            "4. ISO/IEC 25040. Actividad 1: Definir la evaluación",
            "5. ISO/IEC 25040. Actividad 2: Diseñar la evaluación",
            "6. Ejemplo práctico de aplicación de una métrica",
            "Referencias",
        ],
    )
    add_blank(doc)


def add_page_numbers(doc: Document) -> None:
    section = doc.sections[0]
    footer = section.footer
    footer.is_linked_to_previous = False
    p = footer.paragraphs[0] if footer.paragraphs else footer.add_paragraph()
    _zero_spacing(p)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER

    run = p.add_run()
    _set_run_font(run, 10)

    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    fld_text = OxmlElement("w:t")
    fld_text.text = "1"
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")

    r = run._r
    r.append(fld_begin)
    r.append(instr)
    r.append(fld_sep)
    r.append(fld_text)
    r.append(fld_end)


def configure_styles(doc: Document) -> None:
    """Arial en Normal y Heading 1-3, centrados, sin espaciado extra."""
    normal = doc.styles["Normal"]
    normal.font.name = FONT
    normal.font.size = Pt(BODY_PT)
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    pf = normal.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(0)
    pf.line_spacing = 1.0

    for level, size in ((1, H1_PT), (2, H2_PT), (3, H3_PT)):
        try:
            st = doc.styles[f"Heading {level}"]
        except KeyError:
            continue
        st.font.name = FONT
        st.font.size = Pt(size)
        st.font.bold = True
        st.font.color.rgb = RGBColor(0, 0, 0)
        st._element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
        spf = st.paragraph_format
        spf.alignment = WD_ALIGN_PARAGRAPH.CENTER
        spf.space_before = Pt(0)
        spf.space_after = Pt(0)
        spf.line_spacing = 1.0


def main():
    doc = Document()
    configure_styles(doc)
    section = doc.sections[0]
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)
    add_page_numbers(doc)

    title = doc.add_paragraph()
    _zero_spacing(title)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = title.add_run("PEC-2. Evaluación de calidad de producto")
    _set_run_font(r, 18, bold=True)
    add_blank(doc)

    add_indice(doc)

    add_heading(doc, "1. Identificación y selección de subcaracterísticas", 1)
    add_blank(doc)
    add_p(
        doc,
        "A partir del documento identificativo 11258975L se han obtenido tres subcaracterísticas "
        "del modelo de calidad de producto ISO/IEC 25010, según el procedimiento descrito en el "
        "enunciado de la PEC-2.",
    )
    add_blank(doc)
    add_bullets(
        doc,
        [
            "Documento utilizado: 11258975L.",
            "Eliminación de letras: 11258975.",
            "Seis últimas cifras: 258975.",
            "Agrupación de dos en dos: 25, 89 y 75.",
            "Aplicación de la tabla de rangos del enunciado a cada grupo.",
        ],
    )
    add_blank(doc)
    add_p(
        doc,
        "Los grupos obtenidos corresponden a las siguientes características y subcaracterísticas, "
        "que constituyen el alcance de esta memoria:",
    )
    add_blank(doc)
    add_table(
        doc,
        ["Grupo", "Característica", "Subcaracterística"],
        [
            ["25", "Capacidad de interacción", "Reconocibilidad de la adecuación"],
            ["89", "Mantenibilidad", "Reusabilidad"],
            ["75", "Flexibilidad", "Reemplazabilidad"],
        ],
    )
    add_p(
        doc,
        "No se han obtenido grupos repetidos. El resto de subcaracterísticas del modelo quedan "
        "fuera del alcance.",
    )
    add_blank(doc)

    add_heading(doc, "2. Planteamiento del problema", 1)
    add_blank(doc)
    add_heading(doc, "2.1. Empresa", 2)
    add_blank(doc)
    add_p(
        doc,
        "SierraRide Atracciones S.A. opera parques de atracciones en varias sedes (montañas rusas, "
        "norias, atracciones acuáticas). Su actividad combina la explotación comercial y el "
        "mantenimiento técnico de atracciones electromecánicas. Antes de intervenir, el personal "
        "de mantenimiento aplica un checklist de apagado seguro: cortar energías (eléctrica, "
        "hidráulica u otras), colocar un candado en el interruptor para impedir su reactivación "
        "accidental y colgar un aviso físico «no encender: hay alguien trabajando». Al finalizar "
        "el trabajo, un técnico autorizado firma la autorización de reinicio: se retiran candados "
        "y avisos y queda registrado quién autorizó volver a encender la atracción. Si se abre el "
        "checklist de otra atracción, se cortan o bloquean interruptores distintos de los "
        "necesarios: la máquina sobre la que se trabaja puede quedar sin asegurar, o el técnico "
        "cree que ya está segura cuando no lo está, y al tocarla con energía aún activa puede "
        "producirse electrocución, aplastamiento o movimiento inesperado de la atracción. Si "
        "además no es posible sustituir el módulo que identifica quién firmó la autorización de "
        "reinicio, se pierde el rastro exigido por inspección y seguro, con riesgo de parada de "
        "atracción y de responsabilidad legal.",
    )
    add_blank(doc)

    add_heading(doc, "2.2. Herramienta software: LockOut Desk", 2)
    add_blank(doc)
    add_p(
        doc,
        "LockOut Desk es la plataforma con la que el personal de mantenimiento selecciona, "
        "previsualiza y despliega el checklist de apagado seguro o de puesta en servicio "
        "adecuado a cada atracción y tipo de intervención. Reutiliza bloques de pasos ya "
        "validados (aislamiento de energía, verificación de ausencia de tensión) y permite "
        "sustituir el módulo de identificación del técnico (credencial, PIN o firma de "
        "autorización de reinicio) sin reconstruir la integración con el inventario de "
        "atracciones ni con el sistema de órdenes de trabajo.",
    )
    add_blank(doc)
    add_heading(doc, "Funcionalidades relevantes", 2)
    add_blank(doc)
    add_bullets(
        doc,
        [
            "Muestra un listado de atracciones y tipos de trabajo, con un resumen del checklist antes de abrirlo, para comprobar que es el adecuado.",
            "Permite buscar y filtrar por sede del parque, por atracción y por clase de trabajo (eléctrico, hidráulico o inspección diaria).",
            "Guarda trozos de checklist reutilizables con número de versión (corte de energía, comprobación de que no queda tensión, aviso «no encender» y firma de autorización de reinicio).",
            "Incluye una pieza de software que identifica al técnico (tarjeta o PIN) y registra quién autorizó el reinicio. Esa pieza se puede cambiar de proveedor sin rehacer toda la aplicación.",
            "Guarda un historial de qué checklist se aplicó, qué versión de bloques se usó y qué técnico firmó, para inspección y seguro.",
        ],
    )
    add_blank(doc)
    add_heading(doc, "Arquitectura (resumen)", 2)
    add_blank(doc)
    add_bullets(
        doc,
        [
            "Aplicación en tableta o navegador web, usada en el taller o junto a la atracción.",
            "Servidor que almacena el catálogo de procedimientos y las versiones de los bloques.",
            "Módulo de identificación del técnico: contrato fijo hacia el resto del sistema, con implementaciones distintas según el proveedor de tarjetas o PIN, de modo que se pueda sustituir una por otra.",
            "Conexión con el inventario de atracciones y con el sistema de órdenes de trabajo.",
            "Equipo de taller (tableta o PC industrial). La lectura de tarjeta es opcional: el técnico también puede identificarse con PIN u otro medio.",
        ],
    )
    add_blank(doc)

    add_heading(doc, "3. Criticidad de las subcaracterísticas seleccionadas", 1)
    add_blank(doc)
    add_p(
        doc,
        "En el contexto de LockOut Desk y del mantenimiento de atracciones de SierraRide, las "
        "tres subcaracterísticas seleccionadas son esenciales: su degradación implica daño "
        "concreto sobre personas, operación o cumplimiento normativo.",
    )
    add_blank(doc)
    add_heading(doc, "3.1. Reconocibilidad de la adecuación", 2)
    add_blank(doc)
    add_p(
        doc,
        "Si el técnico no identifica en un tiempo breve si el procedimiento corresponde al "
        "apagado eléctrico de la montaña rusa A o al de la atracción acuática B, puede "
        "intervenir con energías aún activas o con puntos de aislamiento incorrectos. El riesgo "
        "es de accidente grave. La posibilidad de reconocer de inmediato la adecuación del "
        "procedimiento a la atracción y al trabajo es, por tanto, condición de uso seguro.",
    )
    add_blank(doc)
    add_heading(doc, "3.2. Reusabilidad", 2)
    add_blank(doc)
    add_p(
        doc,
        "Sin bloques reutilizables y versionados, cada atracción o cada sede obligaría a redactar "
        "procedimientos desde cero. Se multiplicarían omisiones de pasos críticos, inconsistencias "
        "entre sedes y costes de mantenimiento documental. SierraRide no puede garantizar "
        "coherencia de seguridad multi-sede sin reutilizar componentes de procedimiento. La "
        "reusabilidad es crítica para la seguridad operativa y para el modelo de mantenimiento.",
    )
    add_blank(doc)
    add_heading(doc, "3.3. Reemplazabilidad", 2)
    add_blank(doc)
    add_p(
        doc,
        "Las sedes cambian de proveedor de credenciales o del sistema de firma de autorización "
        "de reinicio, o pueden exigir sustituir el propio LockOut Desk. Si el producto o su "
        "conector de identificación no pueden reemplazarse sin romper el inventario de atracciones "
        "y el historial de autorizaciones de reinicio, el parque queda atrapado o con huecos en "
        "el rastro de auditoría exigido por inspección y seguro. La reemplazabilidad es crítica "
        "ante auditorías y cambios de proveedor.",
    )
    add_blank(doc)

    add_heading(doc, "4. ISO/IEC 25040. Actividad 1: Definir la evaluación", 1)
    add_blank(doc)
    add_p(
        doc,
        "Se aplica el modelo de evaluación ISO/IEC 25040 asociado a ISO/IEC 25010. A continuación "
        "se desarrolla la Actividad 1 (Definir la evaluación). La Actividad 2 se presenta en el "
        "apartado siguiente.",
    )
    add_blank(doc)
    add_heading(doc, "4.1. Establecer los requisitos de la evaluación", 2)
    add_blank(doc)
    add_p(
        doc,
        "Se evaluará la calidad de producto de LockOut Desk respecto a las tres subcaracterísticas "
        "seleccionadas (grupos 25, 89 y 75), en un contexto de mantenimiento de atracciones que "
        "comprende la elección del checklist de apagado seguro, su despliegue y la sustitución "
        "del conector de identificación del técnico en entorno de prueba. El objetivo es decidir "
        "si el producto es aceptable para un piloto en tres sedes, conforme a los umbrales de la "
        "Actividad 2. Restricciones: sin intervención sobre atracciones en servicio con público. "
        "Datos de prueba en banco o atracción fuera de horario. Ventana de dos semanas de "
        "laboratorio y una semana de prueba de tarea con técnicos.",
    )
    add_blank(doc)
    add_heading(doc, "4.2. Especificar los requisitos de la evaluación", 2)
    add_blank(doc)
    add_p(
        doc,
        "Para cada subcaracterística se define una métrica primaria con umbral de aceptación "
        "(Actividad 2). El rigor es técnico intermedio: medición repetible, sin certificación "
        "formal completa. Criterio global: las tres métricas primarias en estado «aceptable». "
        "Si alguna resulta «no aceptable», no se autoriza el piloto.",
    )
    add_blank(doc)
    add_heading(doc, "4.3. Identificar las partes de la evaluación", 2)
    add_blank(doc)
    add_table(
        doc,
        ["Rol", "Quién"],
        [
            ["Solicitante", "Dirección de mantenimiento de SierraRide Atracciones S.A."],
            ["Evaluador", "Consultor de calidad externo (equipo de evaluación)"],
            ["Desarrollador", "Equipo LockOut Desk (builds, registros y código de conectores)"],
            ["Usuario representativo", "Doce técnicos de mantenimiento de tres sedes piloto"],
            ["Producto bajo evaluación", "LockOut Desk v1.x (catálogo, bloques, conector de identificación A)"],
        ],
    )
    add_heading(doc, "4.4. Definir el alcance y el rigor", 2)
    add_blank(doc)
    add_p(
        doc,
        "Alcance incluido: interfaz de catálogo y vista previa, biblioteca de bloques del "
        "checklist de apagado seguro, y sustitución del conector de identificación A por B en "
        "entorno de prueba previo a producción. Alcance excluido: redacción técnica completa "
        "de cada procedimiento mecánico, rendimiento bajo carga masiva, y evaluación de seguridad "
        "industrial completa del parque salvo lo imprescindible para la prueba. Rigor: protocolo "
        "de medición escrito, al menos dos repeticiones donde proceda, e informe con limitaciones "
        "explícitas.",
    )
    add_blank(doc)

    add_heading(doc, "5. ISO/IEC 25040. Actividad 2: Diseñar la evaluación", 1)
    add_blank(doc)
    add_p(
        doc,
        "Para cada subcaracterística se define una métrica primaria, los datos necesarios, el "
        "tipo de herramienta de obtención, las condiciones de medida y la regla de decisión.",
    )
    add_blank(doc)

    metricas = [
        {
            "sub": "Reconocibilidad de la adecuación",
            "nombre": "Tasa de elección correcta a tiempo (R)",
            "kind": "R",
            "explicacion": (
                "Se usa un porcentaje porque la pregunta es qué fracción de intentos elige el "
                "checklist correcto a tiempo. N_ok cuenta esos aciertos en 10 segundos o menos "
                "(tope operativo fijado para esta evaluación: si tarda más, el reconocimiento ya "
                "no se considera inmediato). N es el total de intentos. El resultado se multiplica "
                "por 100 para expresarlo en tanto por ciento. Los umbrales 90 % / 80 % son el "
                "criterio de aceptación del piloto definido en esta memoria."
            ),
            "datos": "Número de técnicos, aciertos y tiempos hasta la apertura.",
            "herramienta": "Entorno de prueba de usabilidad con registro de clics y tiempos. Guion de tarea estandarizado.",
            "condiciones": "Doce técnicos. Tres tareas cada uno. Pantalla de catálogo sin ayudas adicionales. Briefing máximo de dos minutos. Sin formación previa específica en LockOut Desk.",
            "umbral": "R ≥ 90 %: aceptable. 80 % ≤ R < 90 %: condicionado. R < 80 %: no aceptable.",
        },
        {
            "sub": "Reusabilidad",
            "nombre": "Porcentaje de reutilización de bloques (PR)",
            "kind": "PR",
            "explicacion": (
                "Se usa un porcentaje para medir cuánto del contenido de los procedimientos nuevos "
                "viene de bloques ya existentes frente a bloques escritos desde cero. B_re son "
                "los bloques reutilizados. B_tot es el total de bloques en esos procedimientos. "
                "En tanto por uno, U = B_re / B_tot. El umbral 70 % / 50 % es el criterio de "
                "aceptación de reutilización fijado para el piloto."
            ),
            "datos": "Inventario de bloques nuevos frente a reutilizados en diez procedimientos (checklist de apagado seguro o de puesta en servicio).",
            "herramienta": "Análisis de composición de plantillas (metadatos de bloques) y hoja de recuento.",
            "condiciones": "Diez procedimientos creados en el sprint de evaluación sobre la misma biblioteca versionada. Cada bloque reutilizado se cuenta una vez por procedimiento en el que aparece.",
            "umbral": "PR ≥ 70 % (U ≥ 0,70): aceptable. 50 % ≤ PR < 70 %: condicionado. PR < 50 %: no aceptable.",
        },
        {
            "sub": "Reemplazabilidad",
            "nombre": "Índice de sustitución del conector (S)",
            "kind": "S",
            "explicacion": (
                "Se usa un índice entre 0 y 1 para resumir lo costoso que resulta cambiar el "
                "conector de identificación: cuantos más fallos (F) y más horas de integración "
                "(H), más bajo es S. El coeficiente 0,1 convierte las horas en la misma escala "
                "que los fallos. F_max = 10 normaliza el resultado. Los umbrales 0,80 / 0,60 son "
                "el criterio de aceptación del cambio de conector en esta memoria."
            ),
            "datos": "Fallos del checklist de integración y horas de esfuerzo.",
            "herramienta": "Checklist de pruebas de integración y registro de esfuerzo en entorno de prueba previo a producción.",
            "condiciones": "Sustitución del conector de identificación A por B manteniendo la misma API. Un ciclo de ocho casos de prueba.",
            "umbral": "S ≥ 0,80: aceptable. 0,60 ≤ S < 0,80: condicionado. S < 0,60: no aceptable.",
        },
    ]
    for m in metricas:
        add_heading(doc, f"{m['sub']}. {m['nombre']}", 2)
        add_blank(doc)
        add_p(doc, "Fórmula:")
        add_equation(doc, m["kind"])
        add_blank(doc)
        add_p(doc, m["explicacion"])
        add_blank(doc)
        add_p(doc, f"Datos: {m['datos']}")
        add_blank(doc)
        add_p(doc, f"Herramienta (tipo): {m['herramienta']}")
        add_blank(doc)
        add_p(doc, f"Condiciones: {m['condiciones']}")
        add_blank(doc)
        add_p(doc, f"Umbral: {m['umbral']}")
        add_blank(doc)

    add_p(
        doc,
        "Cada métrica se clasifica en aceptable, condicionado o no aceptable según su umbral. "
        "La decisión de piloto exige las tres métricas en aceptable, o como máximo una en "
        "condicionado acompañada de un plan de mitigación escrito. Las herramientas se "
        "describen por tipo y capacidad.",
    )
    add_blank(doc)

    add_heading(doc, "6. Ejemplo práctico de aplicación de una métrica", 1)
    add_blank(doc)
    add_p(
        doc,
        "El enunciado de la PEC-2 pide un ejemplo práctico aplicando una de las métricas ya "
        "diseñadas. Se elige la métrica R (tasa de elección correcta a tiempo) de la Actividad "
        "2, asociada a la reconocibilidad de la adecuación (grupo 25), porque mide justo si el "
        "técnico abre a tiempo el checklist correcto en el catálogo de LockOut Desk. En los "
        "apartados siguientes se explica cómo se tomaron los datos, cómo se calculó R, qué dice "
        "el umbral sobre ese resultado y hasta dónde llega la conclusión.",
    )
    add_blank(doc)
    add_heading(doc, "6.1. Toma de datos", 2)
    add_blank(doc)
    add_bullets(
        doc,
        [
            "Los participantes son doce técnicos de mantenimiento de las tres sedes piloto, los mismos usuarios representativos identificados en el apartado 4.3.",
            "Cada técnico realiza tres tareas distintas, una por tipo de checklist, para no medir un solo caso: abrir el checklist de apagado eléctrico de la montaña rusa Norte, abrir el checklist de inspección diaria de la noria y abrir el checklist de apagado hidráulico de la atracción acuática.",
            "En cada tarea el técnico mira el catálogo de LockOut Desk. Se cronometra desde que ve la pantalla hasta el clic con el que abre el procedimiento que cree correcto. Un observador anota si ese procedimiento es realmente el adecuado.",
            "Cada pareja técnico-tarea cuenta como un intento. Por tanto el número total de intentos es N = 12 técnicos × 3 tareas = 36. Ese N es el denominador de la fórmula de R definida en la Actividad 2.",
        ],
    )
    add_blank(doc)
    add_heading(doc, "6.2. Datos obtenidos", 2)
    add_blank(doc)
    add_bullets(
        doc,
        [
            "Intentos totales: N = 36 (el valor del apartado 6.1).",
            "Elecciones correctas en 10 segundos o menos: N_ok = 31. El límite de 10 s es el que fija la definición de R en la Actividad 2.",
            "De los cinco intentos que no entran en N_ok: tres abrieron el checklist correcto pero fuera de plazo, y dos abrieron uno incorrecto.",
        ],
    )
    add_blank(doc)
    add_heading(doc, "6.3. Cálculo", 2)
    add_blank(doc)
    add_equation(doc, "R_calc")
    add_blank(doc)
    add_p(
        doc,
        "La fórmula de la Actividad 2 es R = (N_ok / N) × 100. Se sustituyen los datos del "
        "apartado 6.2: N_ok = 31 y N = 36. Entonces R = (31 / 36) × 100 ≈ 86,1 %. Es decir, en "
        "torno al 86 % de los intentos eligieron el checklist correcto dentro del tiempo fijado.",
    )
    add_blank(doc)
    add_heading(doc, "6.4. Criterio y decisión", 2)
    add_blank(doc)
    add_p(
        doc,
        "Paso 1: el apartado 6.3 dio R ≈ 86,1 %. Paso 2: en la Actividad 2 el umbral de R dice "
        "que R ≥ 90 % es aceptable, que entre 80 % y 90 % es condicionado, y que por debajo de "
        "80 % es no aceptable. Paso 3: 86,1 % está entre 80 y 90, así que el resultado de R es "
        "condicionado (no llega al 90 % que se pedía para aceptar sin reservas). Paso 4: la "
        "regla de piloto de esta memoria pide las tres métricas en aceptable, o como máximo una "
        "condicionada con plan de mitigación. Como R queda condicionada, no se autoriza el "
        "piloto completo en tres sedes. Sí se autoriza un piloto en una sola sede, tras mejorar "
        "los nombres del catálogo y la vista previa, y se repetirá la prueba hasta obtener R ≥ 90 %.",
    )
    add_blank(doc)
    add_heading(doc, "6.5. Limitaciones", 2)
    add_blank(doc)
    add_bullets(
        doc,
        [
            "La muestra de doce técnicos no representa todos los oficios ni sedes.",
            "El entorno de laboratorio o atracción fuera de servicio no reproduce las condiciones de un parque en horario comercial.",
            "El briefing de dos minutos puede sesgar el valor de R.",
            "La métrica no evalúa la corrección técnica del contenido del checklist de apagado, sino el reconocimiento de su adecuación en el catálogo.",
        ],
    )
    add_blank(doc)

    add_heading(doc, "Referencias", 1)
    add_blank(doc)
    add_p(
        doc,
        "Familia ISO/IEC 25000 (iso25000.com), en particular ISO/IEC 25010 e ISO/IEC 25040, "
        "y material complementario UD2 de la asignatura.",
    )

    doc.save(OUT)
    print(f"Escrito: {OUT}")


if __name__ == "__main__":
    main()
