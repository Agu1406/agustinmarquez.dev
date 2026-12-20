# -*- coding: utf-8 -*-
"""ACT03 3.3. Exterior diurna sobre LuYu-Scan_start.mb."""

from __future__ import print_function

import os
import sys

import maya.cmds as cmds

HERE = os.path.dirname(os.path.abspath(__file__))
ACT = os.path.abspath(os.path.join(HERE, ".."))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SCENE = os.path.join(ACT, "scene", "LuYu-Scan_start.mb")
HDR_DAWN = os.path.join(ACT, "sourceimage", "belfast_sunset_puresky_4k.hdr")
HDR_DAY = os.path.join(ACT, "sourceimage", "HDR_111_Parking_Lot_2_Ref.hdr")
EXR_DAY = os.path.join(ACT, "sourceimage", "golden_gate_hills_4k.exr")
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

import act03_lib as lib


def _clay():
    shader = lib.make_standard("luyu_clay_mat", (0.72, 0.72, 0.70), roughness=0.62, specular=0.2)
    if cmds.objExists("Lu_Yu_obj:Mesh"):
        lib.assign_shader("Lu_Yu_obj:Mesh", shader)


def _ground(color, name="Suelo_Exterior"):
    if cmds.objExists(name):
        cmds.delete(name)
    ground = cmds.polyPlane(name=name, width=1800, height=1800, sx=1, sy=1, ch=False)[0]
    cmds.move(-20, -3.0, -6, ground)
    shader = lib.make_standard(name + "_mat", color, roughness=0.85, specular=0.08)
    lib.assign_shader(ground, shader)
    return ground


def _cove(color):
    _ground(color, "Suelo_Exterior")
    if cmds.objExists("Fondo_Exterior"):
        cmds.delete("Fondo_Exterior")
    wall = cmds.polyPlane(name="Fondo_Exterior", width=1800, height=900, sx=1, sy=1, ch=False)[0]
    cmds.rotate(90, 0, 0, wall)
    cmds.move(-20, 420, -520, wall)
    shader = lib.make_standard("Fondo_Exterior_mat", color, roughness=0.9, specular=0.05)
    lib.assign_shader(wall, shader)


def _cameras():
    front = lib.make_camera("cam_frontal", (-20.0, 140.0, 820.0), (-20.0, 130.0, -6.0), focal=45)
    side = lib.make_camera("cam_lateral", (760.0, 140.0, -6.0), (-20.0, 130.0, -6.0), focal=45)
    lib.make_camera("cam_vista", (480.0, 340.0, 980.0), (-20.0, 110.0, 180.0), focal=32)
    return front, side


def _clear_lights():
    for node in cmds.ls(type="light") or []:
        parents = cmds.listRelatives(node, parent=True) or []
        if parents and parents[0] not in ("persp", "top", "front", "side"):
            try:
                cmds.delete(parents[0])
            except Exception:
                pass
    for node in ("Key_Light", "GI_Sky", "Sun_Light", "Spot_Haz"):
        if cmds.objExists(node):
            cmds.delete(node)


def _remap_missing_textures():
    local = EXR_DAY.replace("\\", "/")
    for node in cmds.ls(type="file") or []:
        path = cmds.getAttr(node + ".fileTextureName") or ""
        if path and not os.path.exists(path):
            cmds.setAttr(node + ".fileTextureName", local, type="string")


def open_base():
    cmds.file(SCENE, open=True, force=True, ignoreVersion=True)
    lib.ensure_arnold()
    _remap_missing_textures()
    _clay()
    _cameras()
    lib.setup_render(1920, 1080, aa=3, diffuse=2)


def setup_proceso1(momento):
    open_base()
    _clear_lights()
    _cove((0.55, 0.56, 0.58))
    if momento == "amanecer":
        # Luz baja y fria, sombra larga, como el ejemplo del proceso 1.
        lib.make_directional("Sun_Light", rotation=(-14, 48, 0), exposure=1.7, temperature=7200)
        dome = lib.make_skydome("GI_Sky", exposure=0.15, temperature=8200)
        cmds.setAttr(lib.shape_of(dome) + ".camera", 0)
    else:
        lib.make_directional("Sun_Light", rotation=(-58, 32, 0), exposure=1.35, temperature=5600)
        dome = lib.make_skydome("GI_Sky", exposure=-0.15, temperature=6500)
        cmds.setAttr(lib.shape_of(dome) + ".camera", 0)
    return "cam_frontal"


def setup_proceso2(momento):
    open_base()
    _clear_lights()
    _ground((0.45, 0.46, 0.42) if momento == "amanecer" else (0.62, 0.63, 0.60))
    sky = cmds.shadingNode("aiPhysicalSky", asTexture=True, name="aiPhysicalSky_ACT")
    dome = lib.make_skydome("GI_Sky", exposure=0.0, color=(1, 1, 1))
    shape = lib.shape_of(dome)
    cmds.connectAttr(sky + ".outColor", shape + ".color", force=True)
    cmds.setAttr(sky + ".turbidity", 1.0)
    cmds.setAttr(sky + ".useDegrees", 1)
    cmds.setAttr(sky + ".azimuth", 175.0)
    cmds.setAttr(sky + ".intensity", 1.0)
    cmds.setAttr(sky + ".enableSun", 1)
    cmds.setAttr(sky + ".enableSky", 1)
    cmds.setAttr(sky + ".sunSize", 0.51)
    if momento == "amanecer":
        cmds.setAttr(sky + ".elevation", 12.0)
        cmds.setAttr(sky + ".turbidity", 2.4)
        lib.set_exposure(shape, 3.3)
        cmds.setAttr(sky + ".sunTint", 1.0, 0.62, 0.38, type="double3")
    else:
        # Valores del ejemplo de clase: Elevation 60, Azimuth 175.
        cmds.setAttr(sky + ".elevation", 60.0)
        lib.set_exposure(shape, 1.7)
    return "cam_frontal"


def setup_proceso3(momento):
    open_base()
    _clear_lights()
    _ground((0.42, 0.42, 0.43))
    dome = lib.make_skydome("GI_Sky", exposure=0.0, color=(1, 1, 1))
    shape = lib.shape_of(dome)
    archivo = cmds.shadingNode("file", asTexture=True, name="ibl_file")
    path = HDR_DAWN if momento == "amanecer" else (HDR_DAY if os.path.exists(HDR_DAY) else EXR_DAY)
    cmds.setAttr(archivo + ".fileTextureName", path.replace("\\", "/"), type="string")
    try:
        cmds.setAttr(archivo + ".colorSpace", "Raw", type="string")
    except Exception:
        try:
            cmds.setAttr(archivo + ".colorSpace", "scene-linear Rec.709-sRGB", type="string")
        except Exception:
            pass
    cmds.connectAttr(archivo + ".outColor", shape + ".color", force=True)
    cmds.setAttr(shape + ".camera", 1)
    lib.set_exposure(shape, -0.35 if momento == "amanecer" else 1.55)
    if momento == "amanecer":
        cmds.setAttr(dome + ".rotateY", 40)
    else:
        cmds.setAttr(dome + ".rotateY", 200)
    return "cam_frontal"


def setup_proceso4(lado):
    open_base()
    _clear_lights()
    _cove((0.50, 0.50, 0.51))
    dome = lib.make_skydome("GI_Sky", exposure=-2.2, temperature=7000)
    cmds.setAttr(lib.shape_of(dome) + ".camera", 0)
    spot = cmds.spotLight(intensity=1.0, coneAngle=52 if lado == "lateral" else 46, penumbra=10)
    transform = cmds.listRelatives(spot, parent=True)[0] if cmds.nodeType(spot) == "spotLight" else spot
    transform = cmds.rename(transform, "Spot_Haz")
    shape = lib.shape_of(transform)
    cmds.setAttr(shape + ".intensity", 1.0)
    lib.set_exposure(shape, 23.0 if lado == "lateral" else 20.0)
    lib.set_temperature(shape, 4800 if lado == "frontal" else 6500)
    cmds.setAttr(shape + ".decayRate", 2)
    cmds.setAttr(shape + ".dropoff", 3)
    cmds.setAttr(shape + ".useRayTraceShadows", 1)
    if cmds.attributeQuery("aiCastVolumetricShadows", node=shape, exists=True):
        cmds.setAttr(shape + ".aiCastVolumetricShadows", 1)
    if lado == "frontal":
        lib.aim_camera(transform, (-20.0, 520.0, 260.0), (-20.0, 140.0, -6.0), focal=50)
    else:
        cmds.xform(transform, ws=True, t=(-460.0, 480.0, -6.0))
        loc = cmds.spaceLocator()[0]
        cmds.xform(loc, ws=True, t=(-20.0, 130.0, -6.0))
        cmds.delete(
            cmds.aimConstraint(
                loc,
                transform,
                aimVector=(0, 0, -1),
                upVector=(0, 1, 0),
                worldUpType="vector",
                worldUpVector=(0, 1, 0),
            )
        )
        cmds.delete(loc)

    volume = cmds.shadingNode("aiAtmosphereVolume", asShader=True, name="atmosfera_haces")
    if cmds.attributeQuery("density", node=volume, exists=True):
        cmds.setAttr(volume + ".density", 0.0012)
    if cmds.attributeQuery("attenuation", node=volume, exists=True):
        cmds.setAttr(volume + ".attenuation", 0.18)
    if cmds.attributeQuery("color", node=volume, exists=True):
        cmds.setAttr(volume + ".color", 0.82, 0.84, 0.86, type="double3")
    cmds.connectAttr(volume + ".message", "defaultArnoldRenderOptions.atmosphere", force=True)
    cmds.setAttr("defaultArnoldRenderOptions.GIVolumeSamples", 2)
    return "cam_frontal" if lado == "frontal" else "cam_lateral"


if __name__ == "__main__":
    setup_proceso1("hora")
    print("ACT0303 escena lista")
