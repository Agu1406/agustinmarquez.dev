# -*- coding: utf-8 -*-
"""Maquetado vertical de ACT03RA6. No publica el PDF en la web."""

from __future__ import print_function

import os

from PIL import Image, ImageDraw, ImageFont


ROOT = os.path.dirname(os.path.abspath(__file__))
ACT = os.path.join(ROOT, "1088CIA_UT03-ACTIVIDADES")
OUT = os.path.join(ROOT, "ACT03RA6_MarquezPinaAgustinAntonio.pdf")

W, H = 1654, 2339  # A4 a 200 dpi
MARGIN = 90
INK = (32, 28, 24)
MUTED = (90, 82, 74)
PAPER = (244, 238, 228)
RULE = (176, 164, 148)
ACCENT = (122, 48, 42)

AUTHOR = "Agustín Antonio Márquez Piña"
MODULE = "1088 Color, iluminación y acabados"


def font(name, size):
    path = os.path.join(r"C:\Windows\Fonts", name)
    return ImageFont.truetype(path, size)


F_TITLE = font("georgiab.ttf", 64)
F_SUB = font("georgia.ttf", 32)
F_H = font("georgiab.ttf", 40)
F_BODY = font("calibri.ttf", 28)
F_SMALL = font("calibri.ttf", 22)
F_SMALL_B = font("calibrib.ttf", 22)


def new_page():
    img = Image.new("RGB", (W, H), PAPER)
    return img, ImageDraw.Draw(img)


def header_footer(draw, activity, page, total_hint=None):
    draw.text((MARGIN, 42), MODULE, font=F_SMALL, fill=MUTED)
    draw.text((MARGIN, 70), activity, font=F_SMALL_B, fill=INK)
    draw.line((MARGIN, 108, W - MARGIN, 108), fill=RULE, width=2)
    footer = "%s    Página %d" % (AUTHOR, page)
    draw.line((MARGIN, H - 78, W - MARGIN, H - 78), fill=RULE, width=2)
    draw.text((MARGIN, H - 62), footer, font=F_SMALL, fill=MUTED)


def paste_fit(page, path, box):
    if not path or not os.path.exists(path):
        draw = ImageDraw.Draw(page)
        draw.rectangle(box, outline=RULE, width=2)
        draw.text((box[0] + 24, box[1] + 24), "Falta la imagen", font=F_BODY, fill=ACCENT)
        return
    im = Image.open(path).convert("RGB")
    bw = box[2] - box[0]
    bh = box[3] - box[1]
    scale = min(bw / float(im.width), bh / float(im.height))
    nw, nh = int(im.width * scale), int(im.height * scale)
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    x = box[0] + (bw - nw) // 2
    y = box[1] + (bh - nh) // 2
    page.paste(im, (x, y))


def wrap(draw, text, font_obj, max_width):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        trial = word if not current else current + " " + word
        if draw.textlength(trial, font=font_obj) <= max_width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_paragraph(draw, text, x, y, font_obj, fill, max_width, leading=36):
    for line in wrap(draw, text, font_obj, max_width):
        draw.text((x, y), line, font=font_obj, fill=fill)
        y += leading
    return y


def img(activity_folder, name):
    return os.path.join(ACT, activity_folder, "images", "entrega", name)


def build():
    pages = []

    # 1 Portada
    page, draw = new_page()
    draw.rectangle((0, 0, 36, H), fill=ACCENT)
    draw.text((MARGIN, 280), "CFGS Animaciones 3D", font=F_SUB, fill=MUTED)
    draw.text((MARGIN, 360), "Iluminación virtual", font=F_TITLE, fill=INK)
    draw.text((MARGIN, 460), "Tarea 3", font=F_H, fill=ACCENT)
    y = 560
    for line in (
        MODULE,
        "Código de actividad ACT03RA6",
        "Autor: " + AUTHOR,
        "1.o A3D, curso 2026",
    ):
        draw.text((MARGIN, y), line, font=F_BODY, fill=INK)
        y += 48
    draw.text((MARGIN, 1900), "Entrega en PDF vertical", font=F_SMALL, fill=MUTED)
    pages.append(page)

    # 2 Indice
    page, draw = new_page()
    header_footer(draw, "Índice", 2)
    draw.text((MARGIN, 150), "Índice", font=F_H, fill=INK)
    items = [
        ("3.1  Modelado del tren de juguete", "3"),
        ("3.2  Iluminación Rembrandt", "5"),
        ("3.3  Iluminación exterior diurna", "7"),
        ("3.4  Pecera, GI y materiales", "13"),
    ]
    y = 250
    for label, num in items:
        draw.text((MARGIN, y), label, font=F_BODY, fill=INK)
        draw.text((W - MARGIN - 40, y), num, font=F_BODY, fill=INK)
        y += 56
    pages.append(page)

    # 3 Actividad 3.1
    page, draw = new_page()
    header_footer(draw, "Actividad 3.1  Modelado del tren de juguete", 3)
    draw.text((MARGIN, 140), "3.1  Tren de juguete", font=F_H, fill=INK)
    draw.text((MARGIN, 200), "Render con Key light y GI. Fondo sin fin.", font=F_SMALL, fill=MUTED)
    paste_fit(page, img("ACT0301_Modelado-IluminaTren", "act0301_render.png"), (MARGIN, 250, W - MARGIN, 1180))
    draw.text((MARGIN, 1210), "Captura en perspectiva: modelo, fondo, luces y cámara.", font=F_SMALL, fill=MUTED)
    paste_fit(page, img("ACT0301_Modelado-IluminaTren", "act0301_captura.png"), (MARGIN, 1260, W - MARGIN, H - 110))
    pages.append(page)

    # 4 Autofoto
    page, draw = new_page()
    header_footer(draw, "Actividad 3.1  Modelado del tren de juguete", 4)
    draw.text((MARGIN, 150), "Autofoto en el puesto", font=F_H, fill=INK)
    y = 230
    y = draw_paragraph(
        draw,
        "La autofoto muestra la pantalla con la vista de cámara completa en Maya. Esa foto la haces tú en el puesto. Aquí queda el hueco para pegarla.",
        MARGIN,
        y,
        F_BODY,
        INK,
        W - 2 * MARGIN,
        40,
    )
    box = (MARGIN, 420, W - MARGIN, 1500)
    draw.rectangle(box, outline=ACCENT, width=3)
    draw.text((MARGIN + 40, 900), "Hueco para la autofoto", font=F_H, fill=ACCENT)
    pages.append(page)

    # 5 Rembrandt render
    page, draw = new_page()
    header_footer(draw, "Actividad 3.2  Iluminación Rembrandt", 5)
    draw.text((MARGIN, 140), "3.2  Iluminación Rembrandt", font=F_H, fill=INK)
    draw.text((MARGIN, 200), "Render vertical 700 x 1000. Key light cálida, Fill neutra y Back fría.", font=F_SMALL, fill=MUTED)
    paste_fit(page, img("ACT0302_IluminaRembrandt-EmilieOBrien", "act0302_render.png"), (MARGIN, 250, W - MARGIN, H - 120))
    pages.append(page)

    # 6 Rembrandt captura
    page, draw = new_page()
    header_footer(draw, "Actividad 3.2  Iluminación Rembrandt", 6)
    draw.text((MARGIN, 140), "Captura en perspectiva", font=F_H, fill=INK)
    draw.text((MARGIN, 200), "Modelo, fondo sin fin, tres proyectores y cámara.", font=F_SMALL, fill=MUTED)
    paste_fit(page, img("ACT0302_IluminaRembrandt-EmilieOBrien", "act0302_captura.png"), (MARGIN, 260, W - MARGIN, H - 120))
    pages.append(page)

    notes = {
        "p1": "Proceso 1. Directional light y GI con sky dome. Al amanecer la luz va a 7200 K y queda baja. A la hora central va a 5600 K. El sol sube y la sombra se acorta. La GI rellena las sombras y deja el volumen.",
        "p2": "Proceso 2. GI con aiPhysicalSky. Al amanecer, elevation 12. A la hora central, elevation 60 y azimuth 175, como el ejemplo. El cielo da el color y la temperatura.",
        "p3": "Proceso 3. IBL (image based lighting) con sky dome. Al amanecer se usa belfast_sunset_puresky_4k.hdr. A la hora central se usa HDR_111_Parking_Lot_2_Ref.hdr. El mapa ilumina y se ve de fondo.",
        "p4": "Proceso 4. Spot light y atmosphere volume. La toma frontal va a 4800 K. La lateral va a 6500 K. Se ven los haces en la atmósfera.",
    }

    ext = None
    for name in os.listdir(ACT):
        scene = os.path.join(ACT, name, "scene", "LuYu-Scan_start.mb")
        if name.startswith("ACT0303") and os.path.exists(scene):
            ext = name
            break
    if not ext:
        raise RuntimeError("No está la carpeta ACT0303 con la escena")

    pairs = [
        (7, "Proceso 1. Luz directa y GI", "act0303_p1_amanecer.png", "act0303_p1_hora.png"),
        (8, "Proceso 2. GI y Physical Sky", "act0303_p2_amanecer.png", "act0303_p2_hora.png"),
        (9, "Proceso 3. IBL", "act0303_p3_amanecer.png", "act0303_p3_hora.png"),
        (10, "Proceso 4. Atmósfera", "act0303_p4_frontal.png", "act0303_p4_lateral.png"),
    ]
    for num, title, top, bottom in pairs:
        page, draw = new_page()
        header_footer(draw, "Actividad 3.3  Iluminación exterior diurna", num)
        if num == 7:
            draw.text((MARGIN, 130), "3.3  Exterior diurna", font=F_H, fill=INK)
            draw.text((MARGIN, 185), title, font=F_SMALL, fill=MUTED)
            top_y = 230
        else:
            draw.text((MARGIN, 130), title, font=F_H, fill=INK)
            top_y = 200
        mid = (top_y + H - 110) // 2
        paste_fit(page, img(ext, top), (MARGIN, top_y, W - MARGIN, mid - 20))
        paste_fit(page, img(ext, bottom), (MARGIN, mid + 10, W - MARGIN, H - 110))
        pages.append(page)

    page, draw = new_page()
    header_footer(draw, "Actividad 3.3  Iluminación exterior diurna", 11)
    draw.text((MARGIN, 130), "Capturas y notas de proceso", font=F_H, fill=INK)
    caps = [
        ("act0303_p1_captura.png", notes["p1"]),
        ("act0303_p2_captura.png", notes["p2"]),
        ("act0303_p3_captura.png", notes["p3"]),
        ("act0303_p4_captura.png", notes["p4"]),
    ]
    y = 200
    slot_h = 480
    for fname, note in caps:
        paste_fit(page, img(ext, fname), (MARGIN, y, MARGIN + 620, y + 340))
        draw_paragraph(draw, note, MARGIN + 650, y + 20, F_SMALL, INK, W - MARGIN - (MARGIN + 650), 30)
        y += slot_h
    pages.append(page)

    # 12 pagina par para que 3.4 empiece en impar
    page, draw = new_page()
    header_footer(draw, "Actividad 3.3  Iluminación exterior diurna", 12)
    draw.text((MARGIN, 150), "Notas de iluminación", font=F_H, fill=INK)
    y = 230
    for key in ("p1", "p2", "p3", "p4"):
        y = draw_paragraph(draw, notes[key], MARGIN, y, F_BODY, INK, W - 2 * MARGIN, 40)
        y += 28
    pages.append(page)

    page, draw = new_page()
    header_footer(draw, "Actividad 3.4  Pecera, GI y materiales", 13)
    draw.text((MARGIN, 140), "3.4  Pecera", font=F_H, fill=INK)
    draw.text((MARGIN, 200), "Render 1000 x 1000. Cristal, agua, color, reflexión y refracción.", font=F_SMALL, fill=MUTED)
    paste_fit(page, img("ACT0304_Pecera", "act0304_render.png"), (MARGIN, 250, W - MARGIN, 1280))
    draw.text((MARGIN, 1310), "Captura en perspectiva: pecera, luces y cámara.", font=F_SMALL, fill=MUTED)
    paste_fit(page, img("ACT0304_Pecera", "act0304_captura.png"), (MARGIN, 1360, W - MARGIN, H - 110))
    pages.append(page)

    pages[0].save(OUT, save_all=True, append_images=pages[1:], resolution=200)
    print(OUT)


if __name__ == "__main__":
    build()
