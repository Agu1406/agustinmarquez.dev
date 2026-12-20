# -*- coding: utf-8 -*-
"""ACT03 3.4. Pecera con materiales de color, reflexion y refraccion."""

from __future__ import print_function

import os
import sys

import maya.cmds as cmds

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SCENE = os.path.abspath(os.path.join(HERE, "..", "scenes", "FishTank_start.mb"))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

import act03_lib as lib


def _assign_contains(token, shader):
    token = token.lower()
    for node in cmds.ls(transforms=True, long=True) or []:
        short = node.split("|")[-1].lower()
        if token not in short:
            continue
        shapes = cmds.listRelatives(node, shapes=True, fullPath=True) or []
        if not shapes:
            continue
        if cmds.nodeType(shapes[0]) not in ("mesh", "nurbsSurface"):
            continue
        lib.assign_shader(node, shader)


def _lambert(name, color, transparency=0.0):
    if cmds.objExists(name):
        cmds.delete(name)
    shader = cmds.shadingNode("lambert", asShader=True, name=name)
    cmds.setAttr(shader + ".color", color[0], color[1], color[2], type="double3")
    cmds.setAttr(shader + ".transparency", transparency, transparency, transparency, type="double3")
    return shader


def apply_materials():
    glass = lib.make_glass("mat_cristal", (1, 1, 1), ior=1.52, roughness=0.01)
    water = lib.make_glass("mat_agua", (0.70, 0.86, 0.93), ior=1.33, roughness=0.0)
    cmds.setAttr(water + ".base", 0.0)
    fish = lib.make_standard("mat_pez", (0.95, 0.52, 0.08), roughness=0.28, specular=0.7)
    cmds.setAttr(fish + ".subsurface", 0.28)
    cmds.setAttr(fish + ".subsurfaceColor", 0.95, 0.42, 0.08, type="double3")
    eye = lib.make_standard("mat_ojo", (0.94, 0.94, 0.92), roughness=0.18, specular=0.65)
    kelp = lib.make_standard("mat_kelp", (0.16, 0.52, 0.18), roughness=0.42, specular=0.25)
    coral = lib.make_standard("mat_coral", (0.78, 0.34, 0.50), roughness=0.42, specular=0.28)
    if cmds.attributeQuery("emission", node=coral, exists=True):
        cmds.setAttr(coral + ".emission", 0.08)
        cmds.setAttr(coral + ".emissionColor", 0.72, 0.28, 0.42, type="double3")
    stone = lib.make_standard("mat_piedra", (0.62, 0.62, 0.60), roughness=0.55, specular=0.25)
    wood = lib.make_standard("mat_mesa", (0.30, 0.17, 0.09), roughness=0.18, specular=0.7)
    wall = lib.make_standard("mat_pared", (0.80, 0.80, 0.78), roughness=0.7, specular=0.12)
    bubble = lib.make_glass("mat_burbuja", (0.92, 0.96, 1.0), ior=1.1, roughness=0.0)

    lib.assign_shader("bowl", glass)
    lib.assign_shader("liquid_scaled_up", water)
    lib.assign_shader("Pez_2", fish)
    lib.assign_shader("desk", wood)
    lib.assign_shader("desk1", wall)
    _assign_contains("kelp", kelp)
    _assign_contains("coral", coral)
    _assign_contains("surface", coral)
    _assign_contains("stroke", coral)
    _assign_contains("stone", stone)
    _assign_contains("pcube", stone)
    if cmds.objExists("pSphere1"):
        lib.assign_shader("pSphere1", eye)
    if cmds.objExists("pSphere2"):
        lib.assign_shader("pSphere2", eye)
    if cmds.objExists("bubbles2"):
        cmds.setAttr("bubbles2.visibility", 1)
        _assign_contains("nurbssphere", bubble)


def preview_for_capture():
    """Arnold no se lee bien en el viewport. Lambert temporal solo para la captura."""
    lib.assign_shader("bowl", _lambert("prev_cristal", (0.78, 0.86, 0.90), 0.72))
    lib.assign_shader("liquid_scaled_up", _lambert("prev_agua", (0.55, 0.74, 0.82), 0.45))
    lib.assign_shader("Pez_2", _lambert("prev_pez", (0.95, 0.52, 0.08)))
    lib.assign_shader("desk", _lambert("prev_mesa", (0.30, 0.17, 0.09)))
    lib.assign_shader("desk1", _lambert("prev_pared", (0.80, 0.80, 0.78)))
    _assign_contains("kelp", _lambert("prev_kelp", (0.16, 0.52, 0.18)))
    coral = _lambert("prev_coral", (0.74, 0.36, 0.48))
    _assign_contains("coral", coral)
    _assign_contains("surface", coral)
    _assign_contains("stroke", coral)
    stone = _lambert("prev_piedra", (0.62, 0.62, 0.60))
    _assign_contains("stone", stone)
    _assign_contains("pcube", stone)
    if cmds.objExists("pSphere1"):
        lib.assign_shader("pSphere1", _lambert("prev_ojo", (0.94, 0.94, 0.92)))
    if cmds.objExists("pSphere2"):
        lib.assign_shader("pSphere2", _lambert("prev_ojo2", (0.94, 0.94, 0.92)))


def restore_render_shaders():
    apply_materials()


def build_scene():
    cmds.file(SCENE, open=True, force=True, ignoreVersion=True)
    lib.ensure_arnold()
    apply_materials()

    cam = lib.make_camera("cam_pecera", (0.0, 4.8, 20.5), (0.0, 3.9, 0.0), focal=52)
    lib.aim_camera("persp", (16.0, 10.0, 20.0), (0.0, 3.5, 0.0), focal=35)

    lib.make_area(
        "Key_Light",
        position=(8.0, 12.0, 10.0),
        rotation=(-40, 35, 0),
        scale=(10, 10, 1),
        exposure=9.3,
        temperature=5200,
    )
    lib.make_area(
        "Fill_Light",
        position=(-9.0, 7.0, 8.0),
        rotation=(-15, -40, 0),
        scale=(12, 12, 1),
        exposure=6.0,
        temperature=6500,
    )
    dome = lib.make_skydome("GI_Sky", exposure=-0.25, temperature=6500)
    cmds.setAttr(lib.shape_of(dome) + ".camera", 0)

    lib.setup_render(1000, 1000, aa=4, diffuse=2, specular=3, transmission=4)
    return cam


if __name__ == "__main__":
    build_scene()
    print("ACT0304 escena lista")
