# -*- coding: utf-8 -*-
import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
SCRIPT_DIR = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "scripts")
OUT = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "images", "entrega")
LOG = os.path.join(OUT, "act0301.log")


def log(msg):
    os.makedirs(OUT, exist_ok=True)
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def run():
    try:
        if ROOT not in sys.path:
            sys.path.insert(0, ROOT)
        if SCRIPT_DIR not in sys.path:
            sys.path.insert(0, SCRIPT_DIR)
        log("START")
        import act0301_tren_madera as tren

        cam = tren.build_scene()
        import maya.cmds as cmds

        log("SCENE_OK cam=" + str(cam))
        log("CAMERAS " + str(cmds.ls(type="camera")))
        log("TRANSFORMS " + str(cmds.ls("cam_tren*", "camera*")))
        tren.render_and_capture(OUT, cam=cam)
        log("RENDER_OK")
        import act03_lib as lib

        scene_path = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "scenes", "Tren_Madera.mb")
        lib.save_scene(scene_path)
        log("SAVE_OK " + scene_path)
        log("DONE")
    except Exception:
        log(traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
