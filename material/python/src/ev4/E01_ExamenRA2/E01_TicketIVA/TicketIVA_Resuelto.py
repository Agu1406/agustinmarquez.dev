"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: ticket de tienda con constante IVA, operadores, int() y salida por consola.
SOLUCION: ver codigo.
"""

IVA = 0.21

nombre = input("Diga el nombre del producto: ")
unidades = int(input("Diga la cantidad de unidades: "))
precio = float(input("Diga el precio del producto: "))

# Primero, precio base
precio_base = unidades * precio

# Segundo, con IVA
importe_iva = precio_base * IVA

# Tercero, total a pagar
total = precio_base + importe_iva

# int(): se pierden los decimales (se trunca hacia 0)
total_entero = int(total)

print()
print("Producto:", nombre)
print("Unidades:", unidades)
print("Base:", precio_base)
print("IVA (21%):", importe_iva)
print("Total:", total)
print("Total truncado (int):", total_entero)
