# -*- coding: utf-8 -*-
import os
import maya.standalone

maya.standalone.initialize(name="python")
import maya.cmds as cmds

path = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\ACT0304_Pecera\scenes\FishTank_start.mb"
cmds.file(path, open=True, force=True, ignoreVersion=True)
print("GEO children", cmds.listRelatives("GEO", children=True, fullPath=True))
print("ALL TRANSFORMS")
for node in cmds.ls(type="transform") or []:
    if node in ("persp", "top", "front", "side"):
        continue
    print(node)

print("SHADING")
for mesh in cmds.ls(type="mesh") or []:
    sg = cmds.listConnections(mesh, type="shadingEngine") or []
    print(mesh, sg)

maya.standalone.uninitialize()
