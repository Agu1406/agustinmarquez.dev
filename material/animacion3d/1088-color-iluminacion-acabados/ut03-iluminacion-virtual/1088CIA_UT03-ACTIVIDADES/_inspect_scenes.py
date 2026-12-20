# -*- coding: utf-8 -*-
import maya.standalone

maya.standalone.initialize(name="python")

import maya.cmds as cmds

print("LOAD_MTOA", cmds.loadPlugin("mtoa", quiet=True))
print("RENDERERS", cmds.renderer(query=True, namesOfAvailableRenderers=True))

SCENES = [
    r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\ACT0302_IluminaRembrandt-EmilieOBrien\scene\EmilieObrien_Start.mb",
    r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\ACT0303_IluminacionExteriorDiurna\scene\LuYu-Scan_start.mb",
    r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES\ACT0304_Pecera\scenes\FishTank_start.mb",
]

# The exterior folder uses an accent. Resolve it.
import os

root = r"C:\Users\Agust\Documents\Repositorios\agustinmarquez.dev\material\animacion3d\1088-color-iluminacion-acabados\ut03-iluminacion-virtual\1088CIA_UT03-ACTIVIDADES"
for name in os.listdir(root):
    if name.startswith("ACT0303"):
        SCENES[1] = os.path.join(root, name, "scene", "LuYu-Scan_start.mb")
        print("EXT_SCENE", SCENES[1], os.path.exists(SCENES[1]))

for path in SCENES:
    print("=" * 60)
    print("OPEN", path, os.path.exists(path))
    cmds.file(path, open=True, force=True, ignoreVersion=True)
    print("UP", cmds.upAxis(query=True, axis=True))
    print("UNITS", cmds.currentUnit(query=True, linear=True))
    transforms = cmds.ls(assemblies=True) or []
    print("ASSEMBLIES", transforms)
    meshes = cmds.ls(type="mesh") or []
    print("MESH_COUNT", len(meshes))
    for mesh in meshes[:40]:
        parent = cmds.listRelatives(mesh, parent=True, fullPath=True)[0]
        bb = cmds.exactWorldBoundingBox(parent)
        print("MESH", parent, "BB", [round(v, 3) for v in bb])
    cams = cmds.ls(type="camera") or []
    for cam in cams:
        parent = cmds.listRelatives(cam, parent=True)[0]
        print(
            "CAM",
            parent,
            "t",
            [round(v, 3) for v in cmds.xform(parent, q=True, ws=True, t=True)],
            "r",
            [round(v, 3) for v in cmds.xform(parent, q=True, ws=True, ro=True)],
            "focal",
            cmds.getAttr(cam + ".focalLength"),
        )
    lights = cmds.ls(type="light") or []
    print("LIGHTS", lights)
    shaders = cmds.ls(materials=True) or []
    print("MATERIALS", shaders)
    print("RENDERER", cmds.getAttr("defaultRenderGlobals.currentRenderer"))
    print("RES", cmds.getAttr("defaultResolution.width"), cmds.getAttr("defaultResolution.height"))

print("DONE")
maya.standalone.uninitialize()
