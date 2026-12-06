"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: factura con constante, if e int().
SOLUCION: ver codigo.
"""

DESCUENTO = 0.15

concepto = input("Concepto => ")
horas = int(input("Horas => "))
precio_hora = float(input("Precio por hora => "))

subtotal = horas * precio_hora
importe_descuento = 0.0
if horas >= 10:
    importe_descuento = subtotal * DESCUENTO
total = subtotal - importe_descuento

# int(): se pierden los decimales
total_entero = int(total)

print()
print("Concepto:", concepto)
print("Horas:", horas)
print("Subtotal:", subtotal)
print("Descuento:", importe_descuento)
print("Total:", total)
print("Total truncado (int):", total_entero)
