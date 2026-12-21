"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: desglose de billetes 50/20/10 con stock limitado de 50
  y funcion mostrar.
SOLUCION: validaciones en orden; min para los de 50; resto con
  division y modulo; mostrar omite cantidad 0.
"""


def mostrar(cantidad, valor):
    if cantidad == 1:
        print(f"1 billete de {valor} €")
    elif cantidad > 1:
        print(f"{cantidad} billetes de {valor} €")


cantidad = int(input())
quedan50 = int(input())

if cantidad <= 0:
    print("Cantidad no válida")
elif cantidad % 10 != 0:
    print("El cajero solo entrega múltiplos de 10 €")
elif cantidad > 600:
    print("Supera el límite diario de 600 €")
else:
    de50 = min(cantidad // 50, quedan50)
    resto = cantidad - de50 * 50
    de20 = resto // 20
    de10 = (resto % 20) // 10
    mostrar(de50, 50)
    mostrar(de20, 20)
    mostrar(de10, 10)
    print(f"Total de billetes: {de50 + de20 + de10}")
