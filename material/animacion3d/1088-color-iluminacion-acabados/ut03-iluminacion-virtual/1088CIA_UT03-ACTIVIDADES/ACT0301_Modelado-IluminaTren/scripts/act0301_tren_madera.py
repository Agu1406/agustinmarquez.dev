# -*- coding: utf-8 -*-
"""ACT03 3.1. Tren de juguete en madera, fondo sin fin, Key light y GI.

Ejecutar en Maya 2027 con Arnold cargado.
Borra Tren_Madera_GRP si se vuelve a lanzar.
"""

from __future__ import print_function

import os
import sys

import maya.cmds as cmds

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

import act03_lib as lib


WOOD = (0.76, 0.64, 0.46)
WOOD_DARK = (0.58, 0.46, 0.32)
GROUP = "Tren_Madera_GRP"


def _shader():
    return lib.make_standard("tren_madera_mat", WOOD, roughness=0.55, specular=0.35)


def _paint(node, shader):
    lib.assign_shader(node, shader)
    return node


def _box(name, w, h, d, pos, shader):
    node = cmds.polyCube(name=name, width=w, height=h, depth=d, ch=False)[0]
    cmds.xform(node, ws=True, t=pos)
    return _paint(node, shader)


def _cyl(name, radius, height, pos, rot, shader, axis="y"):
    node = cmds.polyCylinder(name=name, radius=radius, height=height, sx=20, ch=False)[0]
    if axis == "x":
        cmds.rotate(0, 0, 90, node)
    elif axis == "z":
        cmds.rotate(90, 0, 0, node)
    cmds.xform(node, ws=True, t=pos)
    if rot:
        cmds.rotate(rot[0], rot[1], rot[2], node, relative=True)
    return _paint(node, shader)


def _cut_box(target, name, size, pos):
    cutter = cmds.polyCube(name=name, width=size[0], height=size[1], depth=size[2], ch=False)[0]
    cmds.xform(cutter, ws=True, t=pos)
    try:
        result = cmds.polyCBoolOp(target, cutter, op=2, ch=False, name=target)[0]
        return result
    except Exception:
        if cmds.objExists(cutter):
            cmds.delete(cutter)
        return target


def _wheel(name, pos, shader, radius=0.72):
    tire = _cyl(name, radius, 0.38, pos, None, shader, axis="z")
    hub = _cyl(name + "_buje", radius * 0.38, 0.46, pos, None, shader, axis="z")
    return cmds.group(tire, hub, name=name + "_GRP")


def build_train():
    if cmds.objExists(GROUP):
        cmds.delete(GROUP)
    shader = _shader()
    dark = lib.make_standard("tren_madera_oscura_mat", WOOD_DARK, roughness=0.6, specular=0.25)

    parts = []

    # Locomotora corta. El frente mira a +X, como en la foto de ejemplo.
    chassis = _box("loco_chasis", 5.4, 0.55, 2.5, (0.15, 1.05, 0), shader)
    boiler = _cyl("loco_caldera", 1.15, 3.05, (0.85, 2.15, 0), None, shader, axis="x")
    boiler_cap = _cyl("loco_frente", 1.18, 0.28, (2.45, 2.15, 0), None, shader, axis="x")
    cabin = _box("loco_cabina", 2.05, 2.5, 2.7, (-1.45, 2.45, 0), shader)
    cabin = _cut_box(cabin, "corte_ventana_lado", (0.72, 0.68, 3.4), (-1.45, 2.72, 0))
    cabin = _cut_box(cabin, "corte_ventana_frente", (3.2, 0.58, 0.58), (-0.48, 2.78, 0))
    _paint(cabin, shader)
    roof = _box("loco_techo", 2.28, 0.22, 2.95, (-1.45, 3.8, 0), shader)
    chimney_base = _cyl("loco_chimenea_base", 0.28, 0.7, (1.7, 3.45, 0), None, shader)
    chimney_top = _cyl("loco_chimenea_copa", 0.42, 0.38, (1.7, 3.95, 0), None, shader)
    dome = _cyl("loco_domo", 0.32, 0.45, (0.35, 3.35, 0), None, shader)
    lamp = _cyl("loco_farol", 0.22, 0.28, (2.65, 2.15, 0), None, dark, axis="x")
    cow = _box("loco_quitapiedras", 0.9, 0.7, 2.3, (2.85, 0.7, 0), shader)
    cmds.rotate(0, 0, -28, cow)

    wheels = []
    wheel_r = 0.72
    rear_r = 0.92
    for i, x in enumerate((1.55, 0.0, -1.55)):
        radius = rear_r if i == 2 else wheel_r
        wheels.append(_wheel("loco_rueda_L%d" % i, (x, radius, 1.28), shader, radius=radius))
        wheels.append(_wheel("loco_rueda_R%d" % i, (x, radius, -1.28), shader, radius=radius))

    # Vagon de pasajeros, con ventanas cuadradas.
    wagon_body = _box("vagon_caja", 3.8, 1.7, 2.5, (-5.35, 1.85, 0), shader)
    wagon_body = _cut_box(wagon_body, "corte_vagon_1", (0.5, 0.46, 3.2), (-4.45, 2.08, 0))
    wagon_body = _cut_box(wagon_body, "corte_vagon_2", (0.5, 0.46, 3.2), (-5.35, 2.08, 0))
    wagon_body = _cut_box(wagon_body, "corte_vagon_3", (0.5, 0.46, 3.2), (-6.25, 2.08, 0))
    _paint(wagon_body, shader)
    wagon_roof = _box("vagon_techo", 4.0, 0.2, 2.7, (-5.35, 2.8, 0), shader)
    wagon_floor = _box("vagon_suelo", 3.9, 0.28, 2.55, (-5.35, 1.05, 0), shader)
    hitch = _box("enganche", 0.7, 0.18, 0.28, (-3.15, 1.1, 0), dark)
    for i, x in enumerate((-4.55, -6.2)):
        wheels.append(_wheel("vagon_rueda_L%d" % i, (x, wheel_r, 1.28), shader, radius=wheel_r))
        wheels.append(_wheel("vagon_rueda_R%d" % i, (x, wheel_r, -1.28), shader, radius=wheel_r))

    # Vagon contenedor: caja abierta, sin techo. El borde superior iguala el techo del primer vagon.
    box_floor = _box("contenedor_suelo", 3.5, 0.28, 2.5, (-9.55, 1.05, 0), shader)
    wall_h = 1.71
    wall_y = 2.045
    box_left = _box("contenedor_lado_L", 3.5, wall_h, 0.18, (-9.55, wall_y, 1.16), shader)
    box_right = _box("contenedor_lado_R", 3.5, wall_h, 0.18, (-9.55, wall_y, -1.16), shader)
    box_front = _box("contenedor_frente", 0.18, wall_h, 2.5, (-7.89, wall_y, 0), shader)
    box_back = _box("contenedor_trasera", 0.18, wall_h, 2.5, (-11.21, wall_y, 0), shader)
    hitch_box = _box("enganche_contenedor", 0.7, 0.18, 0.28, (-7.55, 1.1, 0), dark)
    for i, x in enumerate((-8.7, -10.4)):
        wheels.append(_wheel("contenedor_rueda_L%d" % i, (x, wheel_r, 1.28), shader, radius=wheel_r))
        wheels.append(_wheel("contenedor_rueda_R%d" % i, (x, wheel_r, -1.28), shader, radius=wheel_r))

    parts.extend(
        [
            chassis,
            boiler,
            boiler_cap,
            cabin,
            roof,
            chimney_base,
            chimney_top,
            dome,
            lamp,
            cow,
            wagon_body,
            wagon_roof,
            wagon_floor,
            hitch,
            box_floor,
            box_left,
            box_right,
            box_front,
            box_back,
            hitch_box,
        ]
        + wheels
    )
    group = cmds.group(parts, name=GROUP)
    cmds.xform(group, ws=True, t=(2.4, 0, 0))
    return group


def build_cyclorama():
    fondo = lib.make_cyclorama("Fondo_SinFin", 360.0, 200.0, 260.0, (0.95, 0.95, 0.93), radius=16.0)
    if cmds.objExists("Fondo_Respaldo"):
        cmds.delete("Fondo_Respaldo")
    respaldo = cmds.polyPlane(name="Fondo_Respaldo", width=420, height=240, sx=1, sy=1, ch=False)[0]
    cmds.rotate(90, 0, 0, respaldo)
    cmds.move(0, 120, -168, respaldo)
    shader = "Fondo_SinFin_mat" if cmds.objExists("Fondo_SinFin_mat") else lib.make_standard(
        "fondo_blanco_mat", (0.95, 0.95, 0.93), roughness=0.85, specular=0.04
    )
    lib.assign_shader(respaldo, shader)
    return fondo


def build_scene():
    cmds.file(new=True, force=True)
    lib.ensure_arnold()
    build_cyclorama()
    build_train()

    # Punto de vista parecido a la foto: locomotora a la derecha, vagon a la izquierda.
    cam = lib.make_camera("cam_tren", (16.8, 5.8, 12.4), (-2.2, 1.7, 0.0), focal=38)
    cmds.setAttr(lib.shape_of(cam) + ".backgroundColor", 0.86, 0.86, 0.84, type="double3")
    persp = "persp"
    lib.aim_camera(persp, (24.0, 13.0, 22.0), (-2.4, 2.0, 0.0), focal=32)

    # Briefing: dos proyectores, Key light + GI.
    lib.make_area(
        "Key_Light",
        position=(10.0, 12.0, 11.0),
        rotation=(-40, 35, 0),
        scale=(8, 8, 1),
        exposure=8.0,
        temperature=5200,
    )
    dome = lib.make_skydome("GI_Sky", exposure=-0.4, temperature=6500)
    cmds.setAttr(lib.shape_of(dome) + ".camera", 0)

    lib.setup_render(1920, 1080, aa=3, diffuse=2)
    cmds.setAttr("defaultRenderGlobals.imageFilePrefix", "act0301_tren", type="string")
    return cam


def render_and_capture(out_dir, cam=None):
    if not cam or not cmds.objExists(cam):
        cams = [c for c in (cmds.ls(type="camera") or []) if "cam_tren" in c or c.startswith("camera")]
        cam = cmds.listRelatives(cams[0], parent=True)[0] if cams else "persp"
    render_path = os.path.join(out_dir, "act0301_render.png")
    capture_path = os.path.join(out_dir, "act0301_captura.png")
    lib.render_png(cam, 1920, 1080, render_path)
    lib.aim_camera("persp", (28.0, 15.0, 26.0), (-2.6, 2.0, 1.4), focal=32)
    lib.capture_persp(
        capture_path,
        camera="persp",
        width=1600,
        height=1000,
        fit=False,
        locator_scale=1.1,
        far_clip=180,
    )
    return render_path, capture_path


if __name__ == "__main__":
    build_scene()
    print("ACT0301 escena lista")
