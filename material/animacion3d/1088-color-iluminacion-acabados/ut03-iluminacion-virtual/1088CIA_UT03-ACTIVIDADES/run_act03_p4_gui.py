# -*- coding: utf-8 -*-
"""Vuelve a renderizar el proceso 4 y su captura."""

from __future__ import print_function

import importlib
import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_act03_p4.log")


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
        os.makedirs(out, exist_ok=True)
        for key, setup, cam in (
            ("p4_frontal", lambda: ext.setup_proceso4("frontal"), "cam_frontal"),
            ("p4_lateral", lambda: ext.setup_proceso4("lateral"), "cam_lateral"),
        ):
            setup()
            lib.render_png(cam, 1920, 1080, os.path.join(out, "act0303_%s.png" % key))
            log("RENDER " + key)
        ext.setup_proceso4("lateral")
        lib.capture_persp(
            os.path.join(out, "act0303_p4_captura.png"),
            camera="cam_vista",
            fit=False,
            hide_domes=True,
            locator_scale=18.0,
            far_clip=1400,
        )
        log("CAPTURE p4")
        log("DONE")
    except Exception:
        log("FAIL\n" + traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
