# -*- coding: utf-8 -*-
"""Monta, renderiza y captura las cuatro actividades de ACT03 dentro de Maya."""

from __future__ import print_function

import importlib
import os
import sys
import traceback

ROOT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
LOG = os.path.join(ROOT, "_act03_run.log")


def log(msg):
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def add_path(path):
    if path not in sys.path:
        sys.path.insert(0, path)


def exterior_dir():
    for name in os.listdir(ROOT):
        candidate = os.path.join(ROOT, name, "scene", "LuYu-Scan_start.mb")
        if name.startswith("ACT0303") and os.path.exists(candidate):
            return os.path.join(ROOT, name)
    raise RuntimeError("No esta la carpeta ACT0303")


def run():
    try:
        open(LOG, "w", encoding="utf-8").write("START\n")
        add_path(ROOT)
        import act03_lib as lib

        importlib.reload(lib)

        # 3.1
        try:
            script_dir = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "scripts")
            add_path(script_dir)
            import act0301_tren_madera as tren

            importlib.reload(tren)
            out = os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "images", "entrega")
            os.makedirs(out, exist_ok=True)
            cam = tren.build_scene()
            tren.render_and_capture(out, cam=cam)
            lib.save_scene(os.path.join(ROOT, "ACT0301_Modelado-IluminaTren", "scenes", "Tren_Madera.mb"))
            log("OK 3.1")
        except Exception:
            log("FAIL 3.1\n" + traceback.format_exc())

        # 3.2
        try:
            script_dir = os.path.join(ROOT, "ACT0302_IluminaRembrandt-EmilieOBrien", "scripts")
            add_path(script_dir)
            import act0302_rembrandt as rem

            importlib.reload(rem)
            out = os.path.join(ROOT, "ACT0302_IluminaRembrandt-EmilieOBrien", "images", "entrega")
            os.makedirs(out, exist_ok=True)
            cam = rem.build_scene()
            lib.render_png(cam, 700, 1000, os.path.join(out, "act0302_render.png"))
            lib.aim_camera("persp", (11.5, 7.2, 9.5), (0.0, 3.3, 0.0), focal=35)
            lib.capture_persp(
                os.path.join(out, "act0302_captura.png"),
                camera="persp",
                fit=False,
                locator_scale=0.7,
                far_clip=60,
            )
            lib.save_scene(os.path.join(ROOT, "ACT0302_IluminaRembrandt-EmilieOBrien", "scene", "EmilieObrien_Rembrandt.mb"))
            log("OK 3.2")
        except Exception:
            log("FAIL 3.2\n" + traceback.format_exc())

        # 3.3
        try:
            act = exterior_dir()
            script_dir = os.path.join(act, "scripts")
            add_path(script_dir)
            import act0303_exterior as ext

            importlib.reload(ext)
            out = os.path.join(act, "images", "entrega")
            os.makedirs(out, exist_ok=True)

            jobs = [
                ("p1_amanecer", lambda: ext.setup_proceso1("amanecer"), "cam_frontal"),
                ("p1_hora", lambda: ext.setup_proceso1("hora"), "cam_frontal"),
                ("p2_amanecer", lambda: ext.setup_proceso2("amanecer"), "cam_frontal"),
                ("p2_hora", lambda: ext.setup_proceso2("hora"), "cam_frontal"),
                ("p3_amanecer", lambda: ext.setup_proceso3("amanecer"), "cam_frontal"),
                ("p3_hora", lambda: ext.setup_proceso3("hora"), "cam_frontal"),
                ("p4_frontal", lambda: ext.setup_proceso4("frontal"), "cam_frontal"),
                ("p4_lateral", lambda: ext.setup_proceso4("lateral"), "cam_lateral"),
            ]
            captures = {
                "p1_hora": "act0303_p1_captura.png",
                "p2_hora": "act0303_p2_captura.png",
                "p3_hora": "act0303_p3_captura.png",
                "p4_lateral": "act0303_p4_captura.png",
            }
            for key, setup, cam in jobs:
                setup()
                lib.render_png(cam, 1920, 1080, os.path.join(out, "act0303_%s.png" % key))
                log("RENDER " + key)
                if key in captures:
                    lib.capture_persp(
                        os.path.join(out, captures[key]),
                        camera="cam_vista",
                        fit=False,
                        hide_domes=True,
                        locator_scale=10.0,
                        far_clip=1400,
                    )
                    log("CAPTURE " + key)
            lib.save_scene(os.path.join(act, "scene", "LuYu_Exterior_P1.mb"))
            log("OK 3.3")
        except Exception:
            log("FAIL 3.3\n" + traceback.format_exc())

        # 3.4
        try:
            script_dir = os.path.join(ROOT, "ACT0304_Pecera", "scripts")
            add_path(script_dir)
            import act0304_pecera as pecera

            importlib.reload(pecera)
            out = os.path.join(ROOT, "ACT0304_Pecera", "images", "entrega")
            os.makedirs(out, exist_ok=True)
            cam = pecera.build_scene()
            lib.render_png(cam, 1000, 1000, os.path.join(out, "act0304_render.png"))
            pecera.preview_for_capture()
            vista = lib.make_camera("cam_vista", (18.0, 11.0, 24.0), (0.0, 3.4, 0.0), focal=32)
            lib.capture_persp(
                os.path.join(out, "act0304_captura.png"),
                camera=vista,
                fit=False,
                locator_scale=0.9,
                far_clip=40,
            )
            pecera.restore_render_shaders()
            log("CAPTURE 3.4")
            lib.save_scene(
                os.path.join(
                    ROOT,
                    "ACT0304_Pecera",
                    "scenes",
                    "FishTank_Look.mb",
                )
            )
            log("OK 3.4")
        except Exception:
            log("FAIL 3.4\n" + traceback.format_exc())

        log("DONE")
    except Exception:
        log("FAIL RUN\n" + traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
