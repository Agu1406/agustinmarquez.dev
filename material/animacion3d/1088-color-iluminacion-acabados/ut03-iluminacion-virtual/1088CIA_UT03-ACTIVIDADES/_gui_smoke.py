# -*- coding: utf-8 -*-
import os
import traceback

LOG = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\_smoke\gui_smoke.log"
OUT = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\_smoke"


def log(msg):
    os.makedirs(OUT, exist_ok=True)
    with open(LOG, "a", encoding="utf-8") as handle:
        handle.write(msg + "\n")


def run():
    try:
        import maya.cmds as cmds
        import mtoa.core as core

        log("START")
        if not cmds.pluginInfo("mtoa", query=True, loaded=True):
            cmds.loadPlugin("mtoa")
        cmds.file(new=True, force=True)
        core.createOptions()
        cmds.polySphere(name="ball", radius=2)
        cmds.move(0, 2, 0, "ball")
        cmds.polyPlane(name="ground", width=20, height=20)
        light = cmds.shadingNode("aiAreaLight", asLight=True, name="keyLight")
        shape = cmds.listRelatives(light, shapes=True)[0]
        cmds.setAttr(shape + ".exposure", 8)
        cmds.xform(light, ws=True, t=[6, 8, 6])
        cam = cmds.camera(name="shotCam")
        cmds.xform(cam[0], ws=True, t=[0, 4, 12])
        cmds.setAttr("defaultRenderGlobals.currentRenderer", "arnold", type="string")
        cmds.setAttr("defaultArnoldRenderOptions.AASamples", 2)
        cmds.setAttr("defaultArnoldRenderOptions.abortOnLicenseFail", 0)
        cmds.workspace(fileRule=["images", OUT])
        cmds.setAttr("defaultArnoldDriver.aiTranslator", "png", type="string")
        cmds.setAttr("defaultRenderGlobals.imageFilePrefix", "gui_smoke", type="string")
        cmds.arnoldRender(batch=True, cam=cam[1], w=640, h=360)
        log("RENDER_CALLED")
        for root, dirs, files in os.walk(OUT):
            for name in files:
                log("FILE " + os.path.join(root, name))
        try:
            img = cmds.playblast(
                frame=1,
                format="image",
                filename=os.path.join(OUT, "playblast").replace("\\", "/"),
                sequenceTime=0,
                clearCache=1,
                viewer=0,
                showOrnaments=1,
                percent=100,
                widthHeight=[640, 360],
                compression="png",
                forceOverwrite=True,
            )
            log("PLAYBLAST " + str(img))
        except Exception as exc:
            log("PLAYBLAST FAIL " + str(exc))
        log("DONE")
    except Exception:
        log(traceback.format_exc())
    finally:
        import maya.cmds as cmds

        cmds.quit(force=True)


import maya.utils

maya.utils.executeDeferred(run)
