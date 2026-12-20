# -*- coding: utf-8 -*-
"""ACT03 3.2. Triangulo de Rembrandt sobre EmilieObrien_Start.mb."""

from __future__ import print_function

import os
import sys

import maya.cmds as cmds

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SCENE = os.path.abspath(os.path.join(HERE, "..", "scene", "EmilieObrien_Start.mb"))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

import act03_lib as lib


def _clay_scene():
    clay = lib.make_standard("emily_clay_mat", (0.62, 0.62, 0.60), roughness=0.55, specular=0.25)
    for mesh in cmds.ls("Emily_2_1:Emily_head", type="transform") or []:
        lib.assign_shader(mesh, clay)
    # El busto llega sin texturas. Se deja la arcilla gris y se ocultan piezas sueltas si molestan.
    if cmds.objExists("Emily_2_1:Emily_head"):
        lib.assign_shader("Emily_2_1:Emily_head", clay)


def build_scene():
    cmds.file(SCENE, open=True, force=True, ignoreVersion=True)
    lib.ensure_arnold()
    _clay_scene()

    for old in ("Fondo_SinFin", "Fondo_Suelo"):
        if cmds.objExists(old):
            cmds.delete(old)
    fondo = cmds.polyPlane(name="Fondo_SinFin", width=48, height=48, sx=1, sy=1, ch=False)[0]
    cmds.rotate(90, 0, 0, fondo)
    cmds.move(0, 10, -8, fondo)
    suelo = cmds.polyPlane(name="Fondo_Suelo", width=48, height=28, sx=1, sy=1, ch=False)[0]
    cmds.move(0, 0, 2, suelo)
    gris = lib.make_standard("fondo_gris_mat", (0.36, 0.36, 0.37), roughness=0.82, specular=0.06)
    lib.assign_shader(fondo, gris)
    lib.assign_shader(suelo, gris)

    # Primer plano vertical. La cara mira a +Z.
    if not cmds.objExists("camera1"):
        cmds.camera(name="camera1")
    lib.aim_camera("camera1", (-0.2, 3.55, 18.5), (-0.15, 3.35, 0.2), focal=85)
    lib.aim_camera("persp", (11.5, 7.2, 9.5), (0.0, 3.3, 0.0), focal=35)

    # Rembrandt: key calida a 45 grados y alta, fill neutra, back fria.
    lib.make_area(
        "Key_Light",
        position=(-5.4, 7.4, 2.4),
        rotation=(-32, -55, 0),
        scale=(2.6, 2.6, 1),
        exposure=8.6,
        temperature=3200,
    )
    lib.make_area(
        "Fill_Light",
        position=(4.2, 3.4, 5.4),
        rotation=(-6, 38, 0),
        scale=(4.2, 4.2, 1),
        exposure=5.5,
        temperature=5600,
    )
    lib.make_area(
        "Back_Light",
        position=(1.6, 6.8, -3.8),
        rotation=(-30, 160, 0),
        scale=(2.4, 2.4, 1),
        exposure=6.8,
        temperature=7500,
    )

    lib.setup_render(700, 1000, aa=4, diffuse=2)
    return "camera1"


if __name__ == "__main__":
    build_scene()
    print("ACT0302 escena lista")
