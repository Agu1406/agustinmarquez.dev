"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Factura de la luz: fijo + energia + descuento 10 % si kWh >= 300.
"""

FIJO = 3.50
PRECIO_KWH = 0.18

kwh = float(input())

if kwh < 0:
    print("Datos no validos")
else:
    energia = kwh * PRECIO_KWH
    descuento = 0.0
    if kwh >= 300:
        descuento = energia * 0.10
    total = FIJO + energia - descuento

    print(f"Fijo: {FIJO:.2f}")
    print(f"Energia: {energia:.2f}")
    print(f"Descuento: {descuento:.2f}")
    print(f"Total: {total:.2f}")
