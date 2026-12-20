# -*- coding: utf-8 -*-
"""ACT03 3.1. Tren de juguete, fondo sin fin, Key light y GI.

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


GROUP = "Tren_Madera_GRP"
WINDOW = 0.52


def _box(name, w, h, d, pos):
    node = cmds.polyCube(name=name, width=w, height=h, depth=d, ch=False)[0]
    cmds.xform(node, ws=True, t=pos)
    return node


def _cyl(name, radius, height, pos, rot, axis="y", sx=24):
    node = cmds.polyCylinder(name=name, radius=radius, height=height, sx=sx, ch=False)[0]
    if axis == "x":
        cmds.rotate(0, 0, 90, node)
    elif axis == "z":
        cmds.rotate(90, 0, 0, node)
    cmds.xform(node, ws=True, t=pos)
    if rot:
        cmds.rotate(rot[0], rot[1], rot[2], node, relative=True)
    return node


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


def _wheel(name, pos, radius=0.72):
    tire = _cyl(name, radius, 0.38, pos, None, axis="z", sx=48)
    hub = _cyl(name + "_buje", radius * 0.38, 0.46, pos, None, axis="z", sx=32)
    return cmds.group(tire, hub, name=name + "_GRP")


def build_train():
    if cmds.objExists(GROUP):
        cmds.delete(GROUP)

    parts = []

    # Locomotora corta. El frente mira a +X, como en la foto de ejemplo.
    chassis = _box("loco_chasis", 5.4, 0.55, 2.5, (0.15, 1.05, 0))
    boiler = _cyl("loco_caldera", 1.15, 3.05, (0.85, 2.15, 0), None, axis="x", sx=40)
    boiler_cap = _cyl("loco_frente", 1.18, 0.28, (2.45, 2.15, 0), None, axis="x", sx=40)
    cabin = _box("loco_cabina", 2.05, 2.5, 2.7, (-1.45, 2.45, 0))
    cabin = _cut_box(cabin, "corte_ventana_lado", (WINDOW, WINDOW, 3.4), (-1.45, 2.72, 0))
    cabin = _cut_box(cabin, "corte_ventana_frente", (3.2, WINDOW, WINDOW), (-0.48, 2.78, 0))
    roof = _box("loco_techo", 2.28, 0.22, 2.95, (-1.45, 3.8, 0))
    chimney_base = _cyl("loco_chimenea_base", 0.28, 0.7, (1.7, 3.45, 0), None)
    chimney_top = _cyl("loco_chimenea_copa", 0.42, 0.38, (1.7, 3.95, 0), None)
    dome = _cyl("loco_domo", 0.32, 0.45, (0.35, 3.35, 0), None)
    lamp = _cyl("loco_farol", 0.22, 0.28, (2.65, 2.15, 0), None, axis="x")
    cow = _box("loco_quitapiedras", 0.9, 0.7, 2.3, (2.85, 0.7, 0))
    cmds.rotate(0, 0, -28, cow)

    wheels = []
    wheel_r = 0.72
    rear_r = 0.92
    for i, x in enumerate((1.55, 0.0, -1.55)):
        radius = rear_r if i == 2 else wheel_r
        wheels.append(_wheel("loco_rueda_L%d" % i, (x, radius, 1.28), radius=radius))
        wheels.append(_wheel("loco_rueda_R%d" % i, (x, radius, -1.28), radius=radius))

    # Vagon de pasajeros, con ventanas del mismo tamaño que la cabina.
    wagon_body = _box("vagon_caja", 3.8, 1.7, 2.5, (-5.35, 1.85, 0))
    wagon_body = _cut_box(wagon_body, "corte_vagon_1", (WINDOW, WINDOW, 3.2), (-4.45, 2.08, 0))
    wagon_body = _cut_box(wagon_body, "corte_vagon_2", (WINDOW, WINDOW, 3.2), (-5.35, 2.08, 0))
    wagon_body = _cut_box(wagon_body, "corte_vagon_3", (WINDOW, WINDOW, 3.2), (-6.25, 2.08, 0))
    wagon_roof = _box("vagon_techo", 4.0, 0.2, 2.7, (-5.35, 2.8, 0))
    wagon_floor = _box("vagon_suelo", 3.9, 0.28, 2.55, (-5.35, 1.05, 0))
    hitch = _box("enganche", 0.7, 0.18, 0.28, (-3.15, 1.1, 0))
    for i, x in enumerate((-4.55, -6.2)):
        wheels.append(_wheel("vagon_rueda_L%d" % i, (x, wheel_r, 1.28), radius=wheel_r))
        wheels.append(_wheel("vagon_rueda_R%d" % i, (x, wheel_r, -1.28), radius=wheel_r))

    # Vagon de carga abierto. Las paredes quedan a media altura del vagon de pasajeros.
    box_floor = _box("contenedor_suelo", 3.5, 0.28, 2.5, (-9.55, 1.05, 0))
    wall_top = 1.45
    floor_top = 1.19
    wall_h = wall_top - floor_top
    wall_y = floor_top + wall_h * 0.5
    box_left = _box("contenedor_lado_L", 3.5, wall_h, 0.18, (-9.55, wall_y, 1.16))
    box_right = _box("contenedor_lado_R", 3.5, wall_h, 0.18, (-9.55, wall_y, -1.16))
    box_front = _box("contenedor_frente", 0.18, wall_h, 2.5, (-7.89, wall_y, 0))
    box_back = _box("contenedor_trasera", 0.18, wall_h, 2.5, (-11.21, wall_y, 0))
    hitch_box = _box("enganche_contenedor", 0.7, 0.18, 0.28, (-7.55, 1.1, 0))
    for i, x in enumerate((-8.7, -10.4)):
        wheels.append(_wheel("contenedor_rueda_L%d" % i, (x, wheel_r, 1.28), radius=wheel_r))
        wheels.append(_wheel("contenedor_rueda_R%d" % i, (x, wheel_r, -1.28), radius=wheel_r))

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
    if cmds.objExists("Fondo_Respaldo"):
        cmds.delete("Fondo_Respaldo")
    # Suelo amplio hacia +Z, curva detrás del tren y pared hacia -Z.
    return lib.make_cyclorama("Fondo_SinFin", 1200.0, 420.0, 320.0, (0.95, 0.95, 0.93), radius=40.0)


def orient_cyclorama(fondo, camera):
    import math

    pos = cmds.xform(camera, q=True, ws=True, t=True)
    yaw = math.degrees(math.atan2(pos[0], pos[2]))
    cmds.rotate(0, yaw, 0, fondo, absolute=True)
    return yaw


def build_scene():
    cmds.file(new=True, force=True)
    lib.ensure_arnold()
    build_cyclorama()
    build_train()

    # Punto de vista parecido a la foto: locomotora a la derecha, vagon a la izquierda.
    cam = lib.make_camera("cam_tren", (16.8, 5.8, 12.4), (-2.2, 1.7, 0.0), focal=38)
    orient_cyclorama("Fondo_SinFin", cam)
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


def _clear_light_guides():
    for name in (
        "guia_key_mat",
        "guia_key_matSG",
        "guia_gi_mat",
        "guia_gi_matSG",
        "Guia_Luz_LYR",
        "Key_Light_Guia",
        "Key_Light_Panel",
        "Key_Light_Flecha",
        "Key_Light_Haz",
        "GI_Sky_Guia",
    ):
        if cmds.objExists(name):
            cmds.delete(name)


def render_and_capture(out_dir, cam=None):
    if not cam or not cmds.objExists(cam):
        cams = [c for c in (cmds.ls(type="camera") or []) if "cam_tren" in c or c.startswith("camera")]
        cam = cmds.listRelatives(cams[0], parent=True)[0] if cams else "persp"
    render_path = os.path.join(out_dir, "act0301_render.png")
    capture_path = os.path.join(out_dir, "act0301_captura.png")
    lib.render_png(cam, 1920, 1080, render_path)
    capture_scene(capture_path)
    return render_path, capture_path


def capture_scene(capture_path):
    _clear_light_guides()
    lib.aim_camera("persp", (36.0, 15.0, 28.0), (-2.0, 4.0, -1.0), focal=30)
    if cmds.objExists("Key_Light"):
        cmds.setAttr("Key_Light.visibility", 1)
    if cmds.objExists("GI_Sky"):
        cmds.setAttr("GI_Sky.visibility", 1)
    if cmds.objExists("GI_SkyShape"):
        cmds.setAttr("GI_SkyShape.skyRadius", 6)
    if cmds.objExists("cam_tren"):
        cmds.setAttr("cam_tren.visibility", 1)
    lib.capture_persp(
        capture_path,
        camera="persp",
        width=1600,
        height=1000,
        fit=False,
        hide_domes=False,
        locator_scale=2.2,
        display_lights="all",
    )
    return capture_path


if __name__ == "__main__":
    build_scene()
    print("ACT0301 escena lista")
