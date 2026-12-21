"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Nomina con horas extra (x1.5) e IRPF 15 %.
"""

IRPF = 0.15

nombre = input("Nombre => ")
horas = int(input("Horas trabajadas => "))
precio_hora = float(input("Precio hora => "))

if horas <= 40:
    bruto = horas * precio_hora
else:
    extras = horas - 40
    bruto = 40 * precio_hora + extras * precio_hora * 1.5

retencion = bruto * IRPF
neto = bruto - retencion

# Conversion a int: se pierden los decimales (truncado)
neto_entero = int(neto)

print()
print("Nombre:", nombre)
print("Bruto:", bruto)
print("Retencion IRPF:", retencion)
print("Neto:", neto)
print("Neto truncado (int):", neto_entero)
