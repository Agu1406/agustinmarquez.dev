# -*- coding: utf-8 -*-
from __future__ import print_function

import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_debug_black.log")
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)


def log(msg):
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def run():
    open(LOG, "w", encoding="utf-8").write("START\n")
    try:
        import maya.cmds as cmds
        import act03_lib as lib

        rem = os.path.join(ROOT, "ACT0302_IluminaRembrandt-EmilieOBrien", "scene", "EmilieObrien_Rembrandt.mb")
        cmds.file(rem, open=True, force=True, ignoreVersion=True)
        lib.ensure_arnold()
        cmds.setAttr("cameraShape1.renderable", 1)
        cmds.setAttr("cameraShape1.farClipPlane", 10000)
        lib.setup_render(350, 500, aa=2, diffuse=1)
        lib.render_png("camera1", 350, 500, os.path.join(ROOT, "_preview", "rem_renderable.png"))
        log("REM renderable")
        if cmds.objExists("Fondo_SinFin"):
            cmds.setAttr("Fondo_SinFin.visibility", 0)
        lib.render_png("camera1", 350, 500, os.path.join(ROOT, "_preview", "rem_nofondo.png"))
        log("REM nofondo")
        lib.render_png("persp", 640, 400, os.path.join(ROOT, "_preview", "rem_persp.png"))
        log("REM persp")
    except Exception:
        log("FAIL\n" + traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
