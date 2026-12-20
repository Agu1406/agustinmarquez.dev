# -*- coding: utf-8 -*-
"""Diagnostico corto del proceso 4. No pisa las imagenes de entrega."""

from __future__ import print_function

import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_debug_p4.log")
OUT = os.path.join(ROOT, "_preview")


def log(msg):
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def run():
    try:
        open(LOG, "w", encoding="utf-8").write("START\n")
        if ROOT not in sys.path:
            sys.path.insert(0, ROOT)
        sys.path.insert(0, os.path.join(ROOT, "ACT0303_IluminacionExteriorDiurna", "scripts"))
        import maya.cmds as cmds
        import act03_lib as lib
        import act0303_exterior as ext

        ext.setup_proceso4("frontal")
        spot = "Spot_Haz"
        shape = lib.shape_of(spot)
        log("SPOT_T " + str(cmds.xform(spot, q=True, ws=True, t=True)))
        log("SPOT_R " + str(cmds.xform(spot, q=True, ws=True, ro=True)))
        log("EXPOSURE " + str(cmds.getAttr(shape + ".aiExposure")))
        log("INTENSITY " + str(cmds.getAttr(shape + ".intensity")))
        log("DECAY " + str(cmds.getAttr(shape + ".decayRate")))
        log("CAM_T " + str(cmds.xform("cam_frontal", q=True, ws=True, t=True)))
        log("ATMO " + str(cmds.listConnections("defaultArnoldRenderOptions.atmosphere")))
        os.makedirs(OUT, exist_ok=True)

        cmds.disconnectAttr(
            cmds.listConnections("defaultArnoldRenderOptions.atmosphere", plugs=True)[0],
            "defaultArnoldRenderOptions.atmosphere",
        )
        path = os.path.join(OUT, "p4_sin_atmosfera.png")
        lib.render_png("cam_frontal", 640, 360, path)
        log("RENDER_SIN " + path)

        cmds.setAttr(shape + ".decayRate", 0)
        lib.set_exposure(shape, 4.0)
        path = os.path.join(OUT, "p4_sin_decay.png")
        lib.render_png("cam_frontal", 640, 360, path)
        log("RENDER_NODECAY " + path)
        log("DONE")
    except Exception:
        log("FAIL\n" + traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
