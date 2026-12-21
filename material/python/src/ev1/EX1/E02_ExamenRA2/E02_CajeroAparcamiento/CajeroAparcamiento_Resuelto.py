"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: tarifa de aparcamiento con minimo y descuento por bono.
SOLUCION: ver codigo.
"""

PRECIO_MINUTO = 0.05
MINIMO = 1.00

minutos = int(input("Minutos estacionados => "))

if minutos < 0:
    print("Error: los minutos no pueden ser negativos.")
else:
    bruto = minutos * PRECIO_MINUTO

    if bruto < MINIMO:
        cobro = MINIMO
    else:
        cobro = bruto

    bono = input("¿Tiene bono? (S/N) => ").strip()

    descuento = 0.0
    if bono == "S" or bono == "s":
        descuento = cobro * 0.10

    total = cobro - descuento

    print()
    print("Minutos:", minutos)
    print("Cobro sin descuento:", cobro)
    print("Descuento:", descuento)
    print("Total a pagar:", total)
