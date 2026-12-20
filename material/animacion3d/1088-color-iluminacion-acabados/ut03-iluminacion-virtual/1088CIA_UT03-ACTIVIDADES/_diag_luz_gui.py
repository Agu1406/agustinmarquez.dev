# -*- coding: utf-8 -*-
"""Separa el frustum de cam_tren del icono de la Key."""

from __future__ import print_function

import os
import sys
import traceback

import maya.cmds as cmds

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
SCENE = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "scenes", "Tren_Madera.mb")
OUT = os.path.join(ROOT, "_preview")
LOG = os.path.join(OUT, "_diag_luz.log")


def log(msg):
    os.makedirs(OUT, exist_ok=True)
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def panel():
    return (cmds.getPanel(type="modelPanel") or [None])[0]


def shot(name):
    path = os.path.join(OUT, name)
    cmds.refresh(force=True)
    cmds.playblast(
        frame=cmds.currentTime(query=True),
        format="image",
        filename=path.replace("\\", "/").replace(".png", ""),
        sequenceTime=0,
        clearCache=1,
        viewer=0,
        showOrnaments=0,
        percent=100,
        widthHeight=[1600, 1000],
        compression="png",
        forceOverwrite=True,
        offScreen=True,
    )
    numbered = path.replace(".png", ".0000.png")
    if os.path.exists(numbered):
        if os.path.exists(path):
            os.remove(path)
        os.replace(numbered, path)
    log("SHOT " + name)


def hide_cameras():
    for cam in cmds.ls(type="camera") or []:
        if cam.startswith("persp"):
            continue
        parent = cmds.listRelatives(cam, parent=True) or [cam]
        cmds.setAttr(parent[0] + ".visibility", 0)


def prep():
    cmds.file(SCENE, open=True, force=True)
    import act03_lib as lib

    lib.ensure_arnold()
    lib.aim_camera("persp", (36.0, 15.0, 28.0), (-2.0, 4.0, -1.0), focal=30)
    cmds.modelPanel(panel(), edit=True, camera="persp")
    cmds.lookThru(panel(), "persp")
    hide_cameras()
    cmds.modelEditor(
        panel(),
        edit=True,
        lights=True,
        cameras=False,
        grid=False,
        displayAppearance="smoothShaded",
        displayLights="all",
    )


def vis(train, cyclo, gi, key):
    cmds.setAttr("Tren_Madera_GRP.visibility", 1 if train else 0)
    cmds.setAttr("Fondo_SinFin.visibility", 1 if cyclo else 0)
    cmds.setAttr("GI_Sky.visibility", 1 if gi else 0)
    cmds.setAttr("Key_Light.visibility", 1 if key else 0)
    if gi:
        cmds.setAttr("GI_SkyShape.skyRadius", 6)


def run():
    try:
        open(LOG, "w", encoding="utf-8").write("START\n")
        if ROOT not in sys.path:
            sys.path.insert(0, ROOT)
        cases = [
            ("k_nada_key", False, False, False, True),
            ("k_nada_nokey", False, False, False, False),
            ("k_tren_key", True, False, False, True),
            ("k_ciclo_key", False, True, False, True),
            ("k_gi_key", False, False, True, True),
            ("k_todo_key", True, True, True, True),
            ("k_todo_nokey", True, True, True, False),
        ]
        for name, train, cyclo, gi, key in cases:
            prep()
            vis(train, cyclo, gi, key)
            shot(name + ".png")
        log("DONE")
    except Exception:
        log("FAIL\n" + traceback.format_exc())
    finally:
        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
