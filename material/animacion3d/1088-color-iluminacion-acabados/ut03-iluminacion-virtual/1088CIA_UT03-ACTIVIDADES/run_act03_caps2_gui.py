# -*- coding: utf-8 -*-
"""Capturas de exterior con las luces visibles."""

from __future__ import print_function

import importlib
import os
import sys
import traceback

import maya.cmds as cmds

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_act03_caps2.log")


def log(msg):
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def run():
    try:
        open(LOG, "w", encoding="utf-8").write("START\n")
        if ROOT not in sys.path:
            sys.path.insert(0, ROOT)
        sys.path.insert(0, os.path.join(ROOT, "ACT0303_IluminacionExteriorDiurna", "scripts"))
        import act03_lib as lib
        import act0303_exterior as ext

        importlib.reload(lib)
        importlib.reload(ext)
        out = os.path.join(ROOT, "ACT0303_IluminacionExteriorDiurna", "images", "entrega")

        shots = [
            ("p1", lambda: ext.setup_proceso1("hora"), "act0303_p1_captura.png", True),
            ("p2", lambda: ext.setup_proceso2("hora"), "act0303_p2_captura.png", False),
            ("p3", lambda: ext.setup_proceso3("hora"), "act0303_p3_captura.png", False),
        ]
        for key, setup, fname, hide in shots:
            setup()
            if cmds.objExists("Sun_Light"):
                cmds.xform("Sun_Light", ws=True, t=(220.0, 460.0, 280.0))
            if cmds.objExists("GI_Sky"):
                cmds.setAttr("GI_Sky.scaleX", 140)
                cmds.setAttr("GI_Sky.scaleY", 140)
                cmds.setAttr("GI_Sky.scaleZ", 140)
                cmds.xform("GI_Sky", ws=True, t=(-20.0, 180.0, -6.0))
            lib.capture_persp(
                os.path.join(out, fname),
                camera="cam_vista",
                fit=False,
                hide_domes=hide,
                locator_scale=18.0,
                far_clip=2400,
            )
            log("CAPTURE " + key)
        log("DONE")
    except Exception:
        log("FAIL\n" + traceback.format_exc())
    finally:
        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
