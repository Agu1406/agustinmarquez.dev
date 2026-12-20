# -*- coding: utf-8 -*-
"""Repite la vista lateral del proceso 4 y las capturas de exterior."""

from __future__ import print_function

import importlib
import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_act03_caps.log")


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

        ext.setup_proceso4("lateral")
        lib.render_png("cam_lateral", 1920, 1080, os.path.join(out, "act0303_p4_lateral.png"))
        log("RENDER p4_lateral")

        shots = [
            ("p1", lambda: ext.setup_proceso1("hora"), "act0303_p1_captura.png"),
            ("p2", lambda: ext.setup_proceso2("hora"), "act0303_p2_captura.png"),
            ("p3", lambda: ext.setup_proceso3("hora"), "act0303_p3_captura.png"),
            ("p4", lambda: ext.setup_proceso4("lateral"), "act0303_p4_captura.png"),
        ]
        for key, setup, fname in shots:
            setup()
            lib.capture_persp(
                os.path.join(out, fname),
                camera="cam_vista",
                fit=False,
                hide_domes=True,
                locator_scale=18.0,
                far_clip=1400,
            )
            log("CAPTURE " + key)
        log("DONE")
    except Exception:
        log("FAIL\n" + traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
