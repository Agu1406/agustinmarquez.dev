# -*- coding: utf-8 -*-
"""Repite solo la captura 3.1 sobre la escena ya guardada."""

from __future__ import print_function

import os
import sys
import traceback

import maya.cmds as cmds

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
SCENE = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "scenes", "Tren_Madera.mb")
SCRIPT_DIR = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "scripts")
OUT = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "images", "entrega")
LOG = os.path.join(OUT, "act0301.log")


def log(msg):
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def run():
    try:
        log("RECAPTURE")
        if ROOT not in sys.path:
            sys.path.insert(0, ROOT)
        if SCRIPT_DIR not in sys.path:
            sys.path.insert(0, SCRIPT_DIR)
        import act03_lib as lib
        import act0301_tren_madera as tren

        cmds.file(SCENE, open=True, force=True)
        lib.ensure_arnold()
        tren.capture_scene(os.path.join(OUT, "act0301_captura.png"))
        lib.save_scene(SCENE)
        log("RECAPTURE_OK")
    except Exception:
        log(traceback.format_exc())
    finally:
        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
