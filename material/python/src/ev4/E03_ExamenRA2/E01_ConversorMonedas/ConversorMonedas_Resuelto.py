"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: convertir euros ↔ dólares con factor de cambio.
SOLUCION: ver codigo.
"""

cantidad = float(input("Introduce la cantidad que deseas convertir => "))
dolares_por_euro = float(input("¿Cuantos dolares son un euro? => "))

print()
print("¡Opciones de conversión!")
print("[1] - Dolares a Euros.")
print("[2] - Euros a Dolares.")
print()
opcion = int(input("Introduce una opción => "))

if opcion == 1:
    resultado = cantidad / dolares_por_euro
    print(f"CONVERSIÓN COMPLETA => {cantidad:.2f}$ = {resultado:.2f}€")
elif opcion == 2:
    resultado = cantidad * dolares_por_euro
    print(f"CONVERSIÓN COMPLETA => {cantidad:.2f}€ = {resultado:.2f}$")
else:
    print("¡Opción no valida! Intentalo de nuevo.")
