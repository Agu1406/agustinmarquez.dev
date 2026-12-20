# -*- coding: utf-8 -*-
import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_debug_p3.log")


def log(msg):
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(str(msg) + "\n")


def run():
    open(LOG, "w", encoding="utf-8").write("START\n")
    try:
        if ROOT not in sys.path:
            sys.path.insert(0, ROOT)
        act = None
        for name in os.listdir(ROOT):
            candidate = os.path.join(ROOT, name, "scene", "LuYu-Scan_start.mb")
            if name.startswith("ACT0303") and os.path.exists(candidate):
                act = os.path.join(ROOT, name)
                break
        script_dir = os.path.join(act, "scripts")
        if script_dir not in sys.path:
            sys.path.insert(0, script_dir)
        import act03_lib as lib
        import act0303_exterior as ext

        log("HDR " + ext.HDR_DAWN + " " + str(os.path.exists(ext.HDR_DAWN)))
        cam = ext.setup_proceso3("amanecer")
        import maya.cmds as cmds

        log("CAM " + cam + " exists " + str(cmds.objExists(cam)))
        log("SHAPE " + lib.shape_of(cam))
        files = cmds.ls(type="file") or []
        for node in files:
            path = cmds.getAttr(node + ".fileTextureName")
            log("FILE " + node + " " + str(path) + " exists " + str(os.path.exists(path or "")))
        if cmds.attributeQuery("abortOnError", node="defaultArnoldRenderOptions", exists=True):
            cmds.setAttr("defaultArnoldRenderOptions.abortOnError", 0)
            log("ABORT_ON_ERROR 0")
        out = os.path.join(act, "images", "entrega", "act0303_p3_amanecer.png")
        lib.setup_render(960, 540, aa=2, diffuse=1)
        if cmds.attributeQuery("abortOnError", node="defaultArnoldRenderOptions", exists=True):
            cmds.setAttr("defaultArnoldRenderOptions.abortOnError", 0)
        lib.render_png(cam, 960, 540, out)
        log("RENDER_OK " + out + " " + str(os.path.exists(out)))
    except Exception:
        log(traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
