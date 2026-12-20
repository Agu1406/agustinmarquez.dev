# -*- coding: utf-8 -*-
"""Repite el proceso 4, las capturas de exterior y la pecera."""

from __future__ import print_function

import importlib
import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_act03_fix.log")


def log(msg):
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def add_path(path):
    if path not in sys.path:
        sys.path.insert(0, path)


def run():
    try:
        open(LOG, "w", encoding="utf-8").write("START\n")
        add_path(ROOT)
        import act03_lib as lib

        importlib.reload(lib)

        act = os.path.join(ROOT, "ACT0303_IluminacionExteriorDiurna")
        add_path(os.path.join(act, "scripts"))
        import act0303_exterior as ext

        importlib.reload(ext)
        out = os.path.join(act, "images", "entrega")
        os.makedirs(out, exist_ok=True)

        captures = [
            ("p1", lambda: ext.setup_proceso1("hora"), "act0303_p1_captura.png"),
            ("p2", lambda: ext.setup_proceso2("hora"), "act0303_p2_captura.png"),
            ("p3", lambda: ext.setup_proceso3("hora"), "act0303_p3_captura.png"),
        ]
        for key, setup, fname in captures:
            setup()
            lib.capture_persp(
                os.path.join(out, fname),
                camera="cam_vista",
                fit=False,
                hide_domes=True,
                locator_scale=10.0,
                far_clip=1400,
            )
            log("CAPTURE " + key)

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
            locator_scale=10.0,
            far_clip=1400,
        )
        log("CAPTURE p4")
        lib.save_scene(os.path.join(act, "scene", "LuYu_Exterior_P4.mb"))
        log("OK 3.3")

        add_path(os.path.join(ROOT, "ACT0304_Pecera", "scripts"))
        import act0304_pecera as pecera

        importlib.reload(pecera)
        fish_out = os.path.join(ROOT, "ACT0304_Pecera", "images", "entrega")
        os.makedirs(fish_out, exist_ok=True)
        cam = pecera.build_scene()
        lib.render_png(cam, 1000, 1000, os.path.join(fish_out, "act0304_render.png"))
        log("RENDER 3.4")
        pecera.preview_for_capture()
        vista = lib.make_camera("cam_vista", (18.0, 11.0, 24.0), (0.0, 3.4, 0.0), focal=32)
        lib.capture_persp(
            os.path.join(fish_out, "act0304_captura.png"),
            camera=vista,
            fit=False,
            locator_scale=0.9,
            far_clip=40,
        )
        pecera.restore_render_shaders()
        log("CAPTURE 3.4")
        lib.save_scene(os.path.join(ROOT, "ACT0304_Pecera", "scenes", "FishTank_Look.mb"))
        log("OK 3.4")
        log("DONE")
    except Exception:
        log("FAIL\n" + traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
