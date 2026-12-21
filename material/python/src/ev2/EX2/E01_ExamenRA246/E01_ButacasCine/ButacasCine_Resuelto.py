"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: sala 4x6 (False=libre), reservas hasta 0 0, mensajes de error
  y plano final con libres.
SOLUCION: indices desde 1; fuera de rango o ocupada imprime mensaje;
  al final recorre la matriz para el plano y el contador de libres.
"""

sala = [[False] * 6 for _ in range(4)]
continuar = True

while continuar:
    fila = int(input("Introduce una fila => "))
    butaca = int(input("Introduce una butaca => "))

    if fila == 0 and butaca == 0:
        continuar = False
    elif fila < 1 or fila > 4 or butaca < 1 or butaca > 6:
        print(f"Butaca {fila}-{butaca} no existe")
    elif sala[fila - 1][butaca - 1]:
        print(f"Butaca {fila}-{butaca} ya ocupada")
    else:
        sala[fila - 1][butaca - 1] = True

libres = 0
for fila_plano in range(4):
    linea = f"{fila_plano + 1} "
    for columna in range(6):
        if sala[fila_plano][columna]:
            linea += "X"
        else:
            linea += "."
            libres += 1
    print(linea)

print(f"Libres: {libres}")
