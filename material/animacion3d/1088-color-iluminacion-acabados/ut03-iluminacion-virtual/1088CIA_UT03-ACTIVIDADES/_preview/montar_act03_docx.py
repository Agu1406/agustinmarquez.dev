# -*- coding: utf-8 -*-
"""Monta el DOCX de ACT03RA6 para convertirlo a Google Docs. No publica nada."""

from __future__ import print_function

import os

from PIL import Image
from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn, nsmap
from docx.shared import Cm, Mm, Pt, RGBColor, Emu
from docx.enum.section import WD_ORIENT


HERE = os.path.dirname(os.path.abspath(__file__))
ACT = os.path.dirname(HERE)
JPG = os.path.join(HERE, "docs_docx_jpg")
OUT = os.path.join(HERE, "ACT03RA6_MarquezPinaAgustinAntonio.docx")

INK = RGBColor(32, 28, 24)
MUTED = RGBColor(90, 82, 74)
ACCENT = RGBColor(122, 48, 42)
PAPER = "F4EEE4"
RULE = "B0A494"

AUTHOR = "Agustín Antonio Márquez Piña"
MODULE = "1088 Color, iluminación y acabados"


def img(folder, name):
    return os.path.join(ACT, folder, "images", "entrega", name)


def compress(src, dest, max_w):
    im = Image.open(src).convert("RGB")
    if im.width > max_w:
        h = int(im.height * (max_w / float(im.width)))
        im = im.resize((max_w, h), Image.Resampling.LANCZOS)
    im.save(dest, "JPEG", quality=72, optimize=True)
    return dest


def shade(cell, hex_color):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), hex_color)
    shd.set(qn("w:val"), "clear")
    tcPr.append(shd)


def set_cell_border(cell, color, sz="12"):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcBorders = OxmlElement("w:tcBorders")
    for edge in ("top", "left", "bottom", "right"):
        el = OxmlElement("w:%s" % edge)
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), sz)
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), color)
        tcBorders.append(el)
    tcPr.append(tcBorders)


def set_run_font(run, name, size, color, bold=False, italic=False):
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:eastAsia"), name)
    run.font.size = Pt(size)
    run.font.color.rgb = color
    run.bold = bold
    run.italic = italic


def add_text(p, text, name, size, color, bold=False, italic=False):
    run = p.add_run(text)
    set_run_font(run, name, size, color, bold, italic)
    return run


def para(doc, text, name="Calibri", size=12, color=INK, bold=False, italic=False,
         align="left", space_before=0, space_after=8, center=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.08
    if align == "center" or center:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    elif align == "right":
        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    add_text(p, text, name, size, color, bold, italic)
    return p


def page_break(doc):
    doc.add_page_break()


def add_picture(doc, path, width_cm):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(8)
    run = p.add_run()
    run.add_picture(path, width=Cm(width_cm))
    return p


def add_page_field(paragraph):
    run1 = paragraph.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    run1._r.append(fld_begin)

    run2 = paragraph.add_run()
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    run2._r.append(instr)
    set_run_font(run2, "Calibri", 9, MUTED)

    run3 = paragraph.add_run()
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run3._r.append(fld_end)


def setup_section(section, activity, first=False):
    section.page_width = Mm(210)
    section.page_height = Mm(297)
    section.orientation = WD_ORIENT.PORTRAIT
    section.left_margin = Mm(16)
    section.right_margin = Mm(16)
    section.top_margin = Mm(18)
    section.bottom_margin = Mm(16)
    section.header_distance = Mm(8)
    section.footer_distance = Mm(8)
    section.different_first_page_header_footer = first

    header = section.header
    header.is_linked_to_previous = False
    hp = header.paragraphs[0]
    hp.clear()
    hp.alignment = WD_ALIGN_PARAGRAPH.LEFT
    add_text(hp, MODULE, "Calibri", 9, MUTED)
    hp2 = header.add_paragraph()
    hp2.paragraph_format.space_before = Pt(0)
    hp2.paragraph_format.space_after = Pt(2)
    add_text(hp2, activity, "Calibri", 10, INK, bold=True)

    footer = section.footer
    footer.is_linked_to_previous = False
    fp = footer.paragraphs[0]
    fp.clear()
    fp.alignment = WD_ALIGN_PARAGRAPH.LEFT
    add_text(fp, AUTHOR + "    Página ", "Calibri", 9, MUTED)
    add_page_field(fp)

    if first:
        section.first_page_header.paragraphs[0].clear()
        section.first_page_footer.paragraphs[0].clear()


def new_section(doc, activity):
    section = doc.add_section()
    setup_section(section, activity, first=False)
    return section


def autofoto_box(doc):
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    cell = table.cell(0, 0)
    cell.width = Cm(17.6)
    shade(cell, "F7F1E8")
    set_cell_border(cell, "7A302A", "16")
    cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
    cell.paragraphs[0].paragraph_format.space_before = Pt(90)
    cell.paragraphs[0].paragraph_format.space_after = Pt(90)
    add_text(cell.paragraphs[0], "Hueco para la autofoto", "Georgia", 18, ACCENT, bold=True)
    # row height
    tr = table.rows[0]._tr
    trPr = tr.get_or_add_trPr()
    trHeight = OxmlElement("w:trHeight")
    trHeight.set(qn("w:val"), "6200")
    trHeight.set(qn("w:hRule"), "atLeast")
    trPr.append(trHeight)


def prepare_images():
    os.makedirs(JPG, exist_ok=True)
    mapping = {
        "act0301_render.jpg": (img("ACT0301_Modelado-IluminaTren", "act0301_render.png"), 1400),
        "act0301_captura.jpg": (img("ACT0301_Modelado-IluminaTren", "act0301_captura.png"), 1400),
        "act0302_render.jpg": (img("ACT0302_IluminaRembrandt-EmilieOBrien", "act0302_render.png"), 900),
        "act0302_captura.jpg": (img("ACT0302_IluminaRembrandt-EmilieOBrien", "act0302_captura.png"), 1400),
        "act0304_render.jpg": (img("ACT0304_Pecera", "act0304_render.png"), 1100),
        "act0304_captura.jpg": (img("ACT0304_Pecera", "act0304_captura.png"), 1400),
    }
    ext = "ACT0303_IluminacionExteriorDiurna"
    for name in (
        "act0303_p1_amanecer.png",
        "act0303_p1_hora.png",
        "act0303_p1_captura.png",
        "act0303_p2_amanecer.png",
        "act0303_p2_hora.png",
        "act0303_p2_captura.png",
        "act0303_p3_amanecer.png",
        "act0303_p3_hora.png",
        "act0303_p3_captura.png",
        "act0303_p4_frontal.png",
        "act0303_p4_lateral.png",
        "act0303_p4_captura.png",
    ):
        mapping[name.replace(".png", ".jpg")] = (img(ext, name), 1400)
    paths = {}
    for dest_name, (src, max_w) in mapping.items():
        dest = os.path.join(JPG, dest_name)
        compress(src, dest, max_w)
        paths[dest_name] = dest
        print(dest_name, os.path.getsize(dest))
    return paths


def build():
    pics = prepare_images()
    doc = Document()
    setup_section(doc.sections[0], "Portada", first=True)

    # Portada
    para(doc, "CFGS Animaciones 3D", "Calibri", 13, MUTED, space_before=48, space_after=6)
    para(doc, "Iluminación virtual", "Georgia", 32, INK, bold=True, space_after=4)
    para(doc, "Tarea 3", "Georgia", 18, ACCENT, bold=True, space_after=18)
    for line in (
        MODULE,
        "Código de actividad ACT03RA6",
        "Autor: " + AUTHOR,
        "1.o A3D, curso 2026",
    ):
        para(doc, line, "Calibri", 13, INK, space_after=4)
    para(doc, "Entrega en PDF vertical", "Calibri", 11, MUTED, space_before=220, space_after=0)

    # Índice
    new_section(doc, "Índice")
    para(doc, "Índice", "Georgia", 22, INK, bold=True, space_before=8, space_after=16)
    items = (
        ("3.1  Modelado del tren de juguete", "3"),
        ("3.2  Iluminación Rembrandt", "5"),
        ("3.3  Iluminación exterior diurna", "7"),
        ("3.4  Pecera, GI y materiales", "13"),
    )
    table = doc.add_table(rows=4, cols=2)
    table.autofit = False
    for i, (label, num) in enumerate(items):
        left, right = table.rows[i].cells
        left.width = Cm(14.5)
        right.width = Cm(2.2)
        left.paragraphs[0].paragraph_format.space_before = Pt(6)
        left.paragraphs[0].paragraph_format.space_after = Pt(6)
        add_text(left.paragraphs[0], label, "Calibri", 13, INK)
        right.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.RIGHT
        right.paragraphs[0].paragraph_format.space_before = Pt(6)
        right.paragraphs[0].paragraph_format.space_after = Pt(6)
        add_text(right.paragraphs[0], num, "Calibri", 13, INK, bold=True)

    # 3.1
    new_section(doc, "Actividad 3.1  Modelado del tren de juguete")
    para(doc, "3.1  Tren de juguete", "Georgia", 20, INK, bold=True, space_before=4, space_after=2)
    para(doc, "Render con Key light y GI. Fondo sin fin.", "Calibri", 11, MUTED, italic=True, space_after=4)
    add_picture(doc, pics["act0301_render.jpg"], 17.4)
    para(doc, "Captura en perspectiva: modelo, fondo, luces y cámara.", "Calibri", 11, MUTED, italic=True, space_after=4)
    add_picture(doc, pics["act0301_captura.jpg"], 17.4)

    new_section(doc, "Actividad 3.1  Modelado del tren de juguete")
    para(doc, "Autofoto en el puesto", "Georgia", 20, INK, bold=True, space_before=4, space_after=8)
    para(
        doc,
        "La autofoto muestra la pantalla con la vista de cámara completa en Maya. Esa foto la haces tú en el puesto. Aquí queda el hueco para pegarla.",
        "Calibri",
        12,
        INK,
        space_after=14,
    )
    autofoto_box(doc)

    # 3.2
    new_section(doc, "Actividad 3.2  Iluminación Rembrandt")
    para(doc, "3.2  Iluminación Rembrandt", "Georgia", 20, INK, bold=True, space_before=4, space_after=2)
    para(doc, "Render vertical 700 x 1000. Key light cálida, Fill neutra y Back fría.", "Calibri", 11, MUTED, italic=True, space_after=4)
    add_picture(doc, pics["act0302_render.jpg"], 11.2)

    new_section(doc, "Actividad 3.2  Iluminación Rembrandt")
    para(doc, "Captura en perspectiva", "Georgia", 20, INK, bold=True, space_before=4, space_after=2)
    para(doc, "Modelo, fondo sin fin, tres proyectores y cámara.", "Calibri", 11, MUTED, italic=True, space_after=4)
    add_picture(doc, pics["act0302_captura.jpg"], 17.4)

    notes = {
        "p1": "Proceso 1. Directional light y GI con sky dome. Al amanecer la luz va a 7200 K y queda baja. A la hora central va a 5600 K. El sol sube y la sombra se acorta. La GI rellena las sombras y deja el volumen.",
        "p2": "Proceso 2. GI con aiPhysicalSky. Al amanecer, elevation 12. A la hora central, elevation 60 y azimuth 175, como el ejemplo. El cielo da el color y la temperatura.",
        "p3": "Proceso 3. IBL (image based lighting) con sky dome. Al amanecer se usa belfast_sunset_puresky_4k.hdr. A la hora central se usa HDR_111_Parking_Lot_2_Ref.hdr. El mapa ilumina y se ve de fondo.",
        "p4": "Proceso 4. Spot light y atmosphere volume. La toma frontal va a 4800 K. La lateral va a 6500 K. Se ven los haces en la atmósfera.",
    }

    pages = (
        ("3.3  Exterior diurna", "Proceso 1. Luz directa y GI", "act0303_p1_amanecer.jpg", "act0303_p1_hora.jpg", True),
        (None, "Proceso 2. GI y Physical Sky", "act0303_p2_amanecer.jpg", "act0303_p2_hora.jpg", False),
        (None, "Proceso 3. IBL", "act0303_p3_amanecer.jpg", "act0303_p3_hora.jpg", False),
        (None, "Proceso 4. Atmósfera", "act0303_p4_frontal.jpg", "act0303_p4_lateral.jpg", False),
    )
    for title, subtitle, top, bottom, first in pages:
        new_section(doc, "Actividad 3.3  Iluminación exterior diurna")
        if first:
            para(doc, title, "Georgia", 20, INK, bold=True, space_before=2, space_after=2)
            para(doc, subtitle, "Calibri", 12, MUTED, italic=True, space_after=4)
        else:
            para(doc, subtitle, "Georgia", 18, INK, bold=True, space_before=2, space_after=4)
        add_picture(doc, pics[top], 16.6)
        add_picture(doc, pics[bottom], 16.6)

    new_section(doc, "Actividad 3.3  Iluminación exterior diurna")
    para(doc, "Capturas y notas de proceso", "Georgia", 20, INK, bold=True, space_before=2, space_after=8)
    caps = (
        ("act0303_p1_captura.jpg", notes["p1"]),
        ("act0303_p2_captura.jpg", notes["p2"]),
        ("act0303_p3_captura.jpg", notes["p3"]),
        ("act0303_p4_captura.jpg", notes["p4"]),
    )
    cap_table = doc.add_table(rows=4, cols=2)
    cap_table.autofit = False
    for i, (fname, note) in enumerate(caps):
        left, right = cap_table.rows[i].cells
        left.width = Cm(7.4)
        right.width = Cm(10.0)
        left.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        run = left.paragraphs[0].add_run()
        run.add_picture(pics[fname], width=Cm(7.0))
        right.paragraphs[0].paragraph_format.space_before = Pt(4)
        add_text(right.paragraphs[0], note, "Calibri", 10, INK)

    new_section(doc, "Actividad 3.3  Iluminación exterior diurna")
    para(doc, "Notas de iluminación", "Georgia", 20, INK, bold=True, space_before=4, space_after=10)
    for key in ("p1", "p2", "p3", "p4"):
        para(doc, notes[key], "Calibri", 12, INK, space_after=10)

    new_section(doc, "Actividad 3.4  Pecera, GI y materiales")
    para(doc, "3.4  Pecera", "Georgia", 20, INK, bold=True, space_before=4, space_after=2)
    para(doc, "Render 1000 x 1000. Cristal, agua, color, reflexión y refracción.", "Calibri", 11, MUTED, italic=True, space_after=4)
    add_picture(doc, pics["act0304_render.jpg"], 11.4)
    para(doc, "Captura en perspectiva: pecera, luces y cámara.", "Calibri", 11, MUTED, italic=True, space_after=4)
    add_picture(doc, pics["act0304_captura.jpg"], 15.6)

    doc.save(OUT)
    print(OUT, os.path.getsize(OUT))


if __name__ == "__main__":
    build()
