# -*- coding: utf-8 -*-
"""Utilidades comunes para montar, renderizar y capturar la ACT03 en Maya 2027."""

from __future__ import print_function

import os

import maya.cmds as cmds
import mtoa.core as core


ROOT = os.path.dirname(os.path.abspath(__file__))


def ensure_arnold():
    if not cmds.pluginInfo("mtoa", query=True, loaded=True):
        cmds.loadPlugin("mtoa")
    core.createOptions()
    cmds.setAttr("defaultRenderGlobals.currentRenderer", "arnold", type="string")


def transform_of(node):
    if cmds.nodeType(node) == "transform":
        return node
    parents = cmds.listRelatives(node, parent=True, fullPath=True) or []
    return parents[0] if parents else node


def shape_of(node):
    if cmds.objectType(node, isAType="transform"):
        shapes = cmds.listRelatives(node, shapes=True, fullPath=True) or []
        return shapes[0] if shapes else node
    return node


def set_exposure(shape, value):
    if cmds.attributeQuery("aiExposure", node=shape, exists=True):
        cmds.setAttr(shape + ".aiExposure", value)
    elif cmds.attributeQuery("exposure", node=shape, exists=True):
        cmds.setAttr(shape + ".exposure", value)


def set_temperature(shape, temperature):
    if not temperature:
        return
    if cmds.attributeQuery("aiUseColorTemperature", node=shape, exists=True):
        cmds.setAttr(shape + ".aiUseColorTemperature", 1)
        cmds.setAttr(shape + ".aiColorTemperature", temperature)


def assign_shader(obj, shader):
    sg = shader + "SG"
    if not cmds.objExists(sg):
        sg = cmds.sets(renderable=True, noSurfaceShader=True, empty=True, name=sg)
        cmds.connectAttr(shader + ".outColor", sg + ".surfaceShader", force=True)
    cmds.sets(obj, edit=True, forceElement=sg)
    return sg


def make_standard(name, color, roughness=0.45, metalness=0.0, specular=1.0):
    if cmds.objExists(name):
        cmds.delete(name)
    shader = cmds.shadingNode("aiStandardSurface", asShader=True, name=name)
    cmds.setAttr(shader + ".base", 1.0)
    cmds.setAttr(shader + ".baseColor", color[0], color[1], color[2], type="double3")
    cmds.setAttr(shader + ".specular", specular)
    cmds.setAttr(shader + ".specularRoughness", roughness)
    cmds.setAttr(shader + ".metalness", metalness)
    return shader


def make_glass(name, color, ior, roughness=0.02, transmission=1.0):
    shader = make_standard(name, color, roughness=roughness, specular=1.0)
    cmds.setAttr(shader + ".transmission", transmission)
    cmds.setAttr(shader + ".specularIOR", ior)
    cmds.setAttr(shader + ".base", 0.0)
    cmds.setAttr(shader + ".specularColor", 1, 1, 1, type="double3")
    return shader


def make_area(name, position, rotation, scale, exposure, temperature, color=None):
    light = cmds.shadingNode("aiAreaLight", asLight=True, name=name + "Shape")
    light = transform_of(light)
    light = cmds.rename(light, name)
    shape = shape_of(light)
    cmds.xform(light, ws=True, t=position)
    cmds.xform(light, ws=True, ro=rotation)
    cmds.setAttr(light + ".scaleX", scale[0])
    cmds.setAttr(light + ".scaleY", scale[1])
    cmds.setAttr(light + ".scaleZ", scale[2] if len(scale) > 2 else 1)
    cmds.setAttr(shape + ".intensity", 1.0)
    set_exposure(shape, exposure)
    if temperature:
        set_temperature(shape, temperature)
    elif color:
        cmds.setAttr(shape + ".color", color[0], color[1], color[2], type="double3")
    cmds.setAttr(shape + ".aiSamples", 2)
    return light


def make_directional(name, rotation, exposure, temperature):
    light = cmds.directionalLight(name=name)
    # directionalLight returns the shape.
    transform = cmds.listRelatives(light, parent=True)[0] if cmds.nodeType(light) != "transform" else light
    shape = shape_of(transform)
    cmds.xform(transform, ws=True, ro=rotation)
    cmds.setAttr(shape + ".intensity", 1.0)
    set_exposure(shape, exposure)
    set_temperature(shape, temperature)
    cmds.setAttr(shape + ".aiAngle", 2.0)
    cmds.setAttr(shape + ".useRayTraceShadows", 1)
    return transform


def make_skydome(name, exposure, temperature=None, color=None):
    light = cmds.shadingNode("aiSkyDomeLight", asLight=True, name=name + "Shape")
    light = transform_of(light)
    light = cmds.rename(light, name)
    shape = shape_of(light)
    cmds.setAttr(shape + ".intensity", 1.0)
    set_exposure(shape, exposure)
    cmds.setAttr(shape + ".aiSamples", 2)
    if temperature:
        set_temperature(shape, temperature)
    elif color:
        cmds.setAttr(shape + ".color", color[0], color[1], color[2], type="double3")
    return light


def aim_camera(camera, position, target, focal=50.0):
    cmds.xform(camera, ws=True, t=position)
    loc = cmds.spaceLocator(name=camera + "_aimTmp")[0]
    cmds.xform(loc, ws=True, t=target)
    cmds.delete(
        cmds.aimConstraint(
            loc,
            camera,
            aimVector=(0, 0, -1),
            upVector=(0, 1, 0),
            worldUpType="vector",
            worldUpVector=(0, 1, 0),
        )
    )
    cmds.delete(loc)
    shape = shape_of(camera)
    if cmds.attributeQuery("focalLength", node=shape, exists=True):
        cmds.setAttr(shape + ".focalLength", focal)
    return camera


def make_camera(name, position, target, focal=50.0):
    camera, shape = cmds.camera(name=name + "Shape")
    camera = cmds.rename(camera, name)
    return aim_camera(camera, position, target, focal)


def make_cyclorama(name, width, depth, height, color, radius=8.0):
    """Fondo sin fin: suelo, curva y pared. La pared queda hacia -Z."""
    import math

    if cmds.objExists(name):
        cmds.delete(name)
    plane = cmds.polyPlane(
        name=name,
        width=width,
        height=depth + height,
        sx=1,
        sy=80,
        ch=False,
    )[0]
    count = cmds.polyEvaluate(plane, vertex=True)
    # El plano nace en XZ. Se recorre desde +Z (suelo, lado de cámara) hacia -Z (pared).
    curve_z = -depth * 0.5 + radius
    for i in range(count):
        x, y, z = cmds.pointPosition(plane + ".vtx[%d]" % i, world=True)
        from_front = (depth + height) * 0.5 - z
        if from_front <= depth - radius:
            new_y = 0.0
            new_z = depth * 0.5 - from_front
        elif from_front <= depth:
            u = (from_front - (depth - radius)) / radius
            angle = u * (math.pi * 0.5)
            new_z = curve_z - radius * math.sin(angle)
            new_y = radius * (1.0 - math.cos(angle))
        else:
            new_y = radius + (from_front - depth)
            new_z = -depth * 0.5
        cmds.xform(plane + ".vtx[%d]" % i, ws=True, t=(x, new_y, new_z))
    shader = make_standard(name + "_mat", color, roughness=0.85, specular=0.04)
    assign_shader(plane, shader)
    cmds.polySoftEdge(plane, angle=180)
    try:
        cmds.setAttr(plane + ".doubleSided", 1)
    except Exception:
        pass
    return plane


def setup_render(width, height, aa=3, diffuse=2, specular=2, transmission=2):
    ensure_arnold()
    cmds.setAttr("defaultResolution.width", width)
    cmds.setAttr("defaultResolution.height", height)
    cmds.setAttr("defaultResolution.deviceAspectRatio", float(width) / float(height))
    cmds.setAttr("defaultResolution.pixelAspect", 1.0)
    cmds.setAttr("defaultArnoldRenderOptions.AASamples", aa)
    cmds.setAttr("defaultArnoldRenderOptions.GIDiffuseSamples", diffuse)
    cmds.setAttr("defaultArnoldRenderOptions.GISpecularSamples", specular)
    cmds.setAttr("defaultArnoldRenderOptions.GITransmissionSamples", transmission)
    cmds.setAttr("defaultArnoldRenderOptions.abortOnLicenseFail", 0)
    if cmds.attributeQuery("abortOnError", node="defaultArnoldRenderOptions", exists=True):
        cmds.setAttr("defaultArnoldRenderOptions.abortOnError", 0)
    if cmds.attributeQuery("renderDevice", node="defaultArnoldRenderOptions", exists=True):
        try:
            cmds.setAttr("defaultArnoldRenderOptions.renderDevice", 1)
        except Exception:
            cmds.setAttr("defaultArnoldRenderOptions.renderDevice", 0)
    cmds.setAttr("defaultArnoldDriver.aiTranslator", "png", type="string")
    cmds.setAttr("defaultArnoldDriver.mergeAOVs", 1)
    cmds.setAttr("defaultRenderGlobals.animation", 0)
    cmds.setAttr("defaultRenderGlobals.outFormatControl", 0)
    cmds.setAttr("defaultRenderGlobals.putFrameBeforeExt", 0)
    cmds.setAttr("defaultRenderGlobals.periodInExt", 1)


def render_png(camera, width, height, out_path):
    import shutil

    ensure_arnold()
    out_dir = os.path.dirname(out_path)
    os.makedirs(out_dir, exist_ok=True)
    tmp_dir = os.path.join(ROOT, "_render_tmp")
    if os.path.isdir(tmp_dir):
        for dirpath, dirs, files in os.walk(tmp_dir):
            for name in files:
                if name.lower().endswith(".png"):
                    try:
                        os.remove(os.path.join(dirpath, name))
                    except Exception:
                        pass
    os.makedirs(tmp_dir, exist_ok=True)
    prefix = "frame"
    cmds.workspace(fileRule=["images", tmp_dir.replace("\\", "/")])
    cmds.setAttr("defaultRenderGlobals.imageFilePrefix", prefix, type="string")
    cam_shape = shape_of(camera)
    if cmds.attributeQuery("renderable", node=cam_shape, exists=True):
        cmds.setAttr(cam_shape + ".renderable", 1)
    if cmds.attributeQuery("farClipPlane", node=cam_shape, exists=True):
        if cmds.getAttr(cam_shape + ".farClipPlane") < 1000:
            cmds.setAttr(cam_shape + ".farClipPlane", 10000)
    started = os.path.getmtime(tmp_dir) if os.path.exists(tmp_dir) else 0
    import time

    started = time.time() - 1.0
    try:
        cmds.arnoldRender(batch=True, cam=cam_shape, w=width, h=height)
    except Exception as exc:
        raise RuntimeError("Fallo el render de %s: %s" % (camera, exc))
    found = []
    for dirpath, dirs, files in os.walk(tmp_dir):
        for name in files:
            if name.lower().endswith(".png"):
                path = os.path.join(dirpath, name)
                if os.path.getmtime(path) >= started:
                    found.append(path)
    if not found:
        raise RuntimeError("Arnold no escribio el PNG de %s" % camera)
    cam_token = camera.split("|")[-1].lower()
    preferred = [path for path in found if cam_token in path.replace("\\", "/").lower()]
    produced = max(preferred or found, key=os.path.getmtime)
    if os.path.exists(out_path):
        os.remove(out_path)
    shutil.copy2(produced, out_path)
    return out_path


def _scale_cameras(camera_scale, far_clip=None, only_shape=None):
    shapes = [only_shape] if only_shape else (cmds.ls(type="camera") or [])
    for shape in shapes:
        try:
            cmds.setAttr(shape + ".locatorScale", camera_scale)
        except Exception:
            pass


def capture_persp(out_path, camera="persp", width=1600, height=1000, fit=True, hide_domes=True, locator_scale=1.0, far_clip=None, display_lights="default"):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    panel = cmds.getPanel(type="modelPanel") or []
    if not panel:
        raise RuntimeError("No hay panel de modelado para la captura")
    panel = panel[0]
    cmds.modelPanel(panel, edit=True, camera=camera)
    try:
        cmds.lookThru(panel, camera)
    except Exception:
        pass
    cmds.setFocus(panel)
    _scale_cameras(locator_scale, far_clip, only_shape=shape_of(camera))
    hidden = []
    if hide_domes:
        for dome in cmds.ls(type="aiSkyDomeLight") or []:
            parent = transform_of(dome)
            if cmds.getAttr(parent + ".visibility"):
                cmds.setAttr(parent + ".visibility", 0)
                hidden.append(parent)
    light_scales = []
    for shape in cmds.ls(lights=True) or []:
        if cmds.nodeType(shape) == "aiSkyDomeLight":
            continue
        parent = transform_of(shape)
        try:
            light_scales.append(
                (
                    parent,
                    cmds.getAttr(parent + ".scaleX"),
                    cmds.getAttr(parent + ".scaleY"),
                    cmds.getAttr(parent + ".scaleZ"),
                )
            )
            cmds.setAttr(parent + ".scaleX", max(cmds.getAttr(parent + ".scaleX"), locator_scale * 8.0))
            cmds.setAttr(parent + ".scaleY", max(cmds.getAttr(parent + ".scaleY"), locator_scale * 8.0))
            cmds.setAttr(parent + ".scaleZ", max(cmds.getAttr(parent + ".scaleZ"), locator_scale * 8.0))
        except Exception:
            pass
    cmds.modelEditor(
        panel,
        edit=True,
        displayAppearance="smoothShaded",
        displayLights=display_lights,
        displayTextures=True,
        cameras=True,
        lights=True,
        grid=False,
        nurbsCurves=True,
        polymeshes=True,
        manipulators=False,
        headsUpDisplay=False,
        useDefaultMaterial=False,
    )
    if fit:
        cmds.viewFit(camera, all=True, fitFactor=0.75)
    cmds.playblast(
        frame=cmds.currentTime(query=True),
        format="image",
        filename=out_path.replace("\\", "/").replace(".png", ""),
        sequenceTime=0,
        clearCache=1,
        viewer=0,
        showOrnaments=1,
        percent=100,
        widthHeight=[width, height],
        compression="png",
        forceOverwrite=True,
        offScreen=True,
    )
    numbered = out_path.replace(".png", ".0000.png")
    alt = out_path.replace(".png", ".png")
    if os.path.exists(numbered):
        if os.path.exists(out_path):
            os.remove(out_path)
        os.replace(numbered, out_path)
    for parent in hidden:
        if cmds.objExists(parent):
            cmds.setAttr(parent + ".visibility", 1)
    for parent, sx, sy, sz in light_scales:
        if cmds.objExists(parent):
            cmds.setAttr(parent + ".scaleX", sx)
            cmds.setAttr(parent + ".scaleY", sy)
            cmds.setAttr(parent + ".scaleZ", sz)
    return out_path


def save_scene(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    cmds.file(rename=path)
    cmds.file(save=True, type="mayaBinary", force=True)
    return path
