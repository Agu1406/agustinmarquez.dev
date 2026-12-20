# -*- coding: utf-8 -*-
import os
import maya.standalone

maya.standalone.initialize(name="python")

import maya.cmds as cmds
import mtoa.core as core

cmds.loadPlugin("mtoa", quiet=True)
cmds.file(new=True, force=True)
core.createOptions()

cmds.polySphere(name="ball", radius=2)
cmds.move(0, 2, 0, "ball")
cmds.polyPlane(name="ground", width=20, height=20)

light = cmds.shadingNode("aiAreaLight", asLight=True, name="keyLight")
shape = cmds.listRelatives(light, shapes=True)[0]
cmds.setAttr(shape + ".intensity", 1)
cmds.setAttr(shape + ".exposure", 8)
cmds.setAttr(shape + ".aiUseColorTemperature", 1)
cmds.setAttr(shape + ".aiColorTemperature", 4500)
cmds.xform(light, ws=True, t=[6, 8, 6])
cmds.xform(light, ws=True, ro=[-40, 40, 0])

cam_nodes = cmds.camera(name="shotCam")
print("CAM NODES", cam_nodes)
print("CAMS", cmds.ls(type="camera"))

out_dir = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\_smoke"
os.makedirs(out_dir, exist_ok=True)
cmds.workspace(fileRule=["images", out_dir])
cmds.setAttr("defaultRenderGlobals.currentRenderer", "arnold", type="string")
cmds.setAttr("defaultResolution.width", 640)
cmds.setAttr("defaultResolution.height", 360)
cmds.setAttr("defaultArnoldRenderOptions.AASamples", 2)
cmds.setAttr("defaultArnoldDriver.aiTranslator", "png", type="string")
cmds.setAttr("defaultArnoldDriver.mergeAOVs", 1)
cmds.setAttr("defaultRenderGlobals.imageFilePrefix", "smoke", type="string")
cmds.setAttr("defaultRenderGlobals.animation", 0)

for cam_name in ("shotCam", "shotCamShape", "persp", "perspShape"):
    print("TRY", cam_name, cmds.objExists(cam_name))

try:
    cmds.arnoldRender(batch=True, cam="perspShape", w=640, h=360)
    print("RENDER perspShape OK")
except Exception as exc:
    print("RENDER perspShape FAIL", exc)

try:
    cmds.arnoldRender(batch=True, cam=cam_nodes[1], w=640, h=360)
    print("RENDER shape OK")
except Exception as exc:
    print("RENDER shape FAIL", exc)

print("AFTER RENDER")
for root, dirs, files in os.walk(out_dir):
    for name in files:
        print("FILE", os.path.join(root, name))

print("SMOKE_DONE")
maya.standalone.uninitialize()
