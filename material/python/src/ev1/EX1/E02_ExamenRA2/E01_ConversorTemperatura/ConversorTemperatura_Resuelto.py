"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: conversion C/F, operadores, int() y consola.
SOLUCION: ver codigo.
"""

temperatura = float(input("Temperatura => "))
texto_escala = input("Escala de origen (C/F) => ").strip()
escala = texto_escala[0] if texto_escala else ""

if escala == "C" or escala == "c":
    # F = C * 9.0 / 5.0 + 32
    resultado = temperatura * 9.0 / 5.0 + 32
    de = "°C"
    a = "°F"
elif escala == "F" or escala == "f":
    # C = (F - 32) * 5.0 / 9.0
    resultado = (temperatura - 32) * 5.0 / 9.0
    de = "°F"
    a = "°C"
else:
    print("Escala no válida. Usa C o F.")
    raise SystemExit

print(temperatura, de, "equivalen a", resultado, a)

# int(): se pierden los decimales (truncado hacia 0)
resultado_entero = int(resultado)
print("Valor truncado (int):", resultado_entero)
