# -*- coding: utf-8 -*-
import maya.standalone

maya.standalone.initialize(name="python")
import maya.cmds as cmds

path = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\ACT0301_Modelado-IluminaTren\scenes\Tren_Madera.mb"
cmds.file(path, open=True, force=True)
print("ASSEMBLIES", cmds.ls(assemblies=True))
for node in cmds.ls(assemblies=True) or []:
    if node in ("persp", "top", "front", "side"):
        continue
    try:
        bb = cmds.exactWorldBoundingBox(node)
        print("BB", node, [round(v, 2) for v in bb])
    except Exception as exc:
        print("BB FAIL", node, exc)
    print("T", node, cmds.xform(node, q=True, ws=True, t=True), "R", cmds.xform(node, q=True, ws=True, ro=True))

for cam in cmds.ls(type="camera") or []:
    parent = cmds.listRelatives(cam, parent=True)[0]
    print("CAM", parent, "t", [round(v, 2) for v in cmds.xform(parent, q=True, ws=True, t=True)], "r", [round(v, 2) for v in cmds.xform(parent, q=True, ws=True, ro=True)])

print("LIGHTS", cmds.ls(type=["aiAreaLight", "aiSkyDomeLight", "directionalLight"]))
maya.standalone.uninitialize()
