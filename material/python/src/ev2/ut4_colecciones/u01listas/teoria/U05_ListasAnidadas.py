"""
U05 — Listas anidadas (lista de listas).

OBJETIVO:
  - Entender una lista cuyos elementos son otras listas.
  - Acceder con dos indices: fila y columna (matriz[fila][columna]).
  - Recorrer con bucles anidados y calcular promedios por fila.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
"""

print("\n¡INICIO DEL PROGRAMA!\n")
"""
PRIMERA PARTE — Matriz 2x3 y acceso [fila][columna].
"""
print("MATRIZ SIMPLE\n")

# Lista de una dimension.
# POSICIONES => [0][1][2]
# VALORES    => [1][2][3]
fila_simple = [1, 2, 3]
print(f"Lista simple: {fila_simple}")

# Matriz: cada elemento es otra lista.
#        [0] [1] [2]
# fila 0 [1] [2] [3]
# fila 1 [4] [5] [6]
matriz = [
    [1, 2, 3],
    [4, 5, 6],
]
print(f"matriz: {matriz}")
print(f"Fila 0: {matriz[0]}")
print(f"Elemento [0][1]: {matriz[0][1]}")
print(f"Elemento [1][2]: {matriz[1][2]}")

"""
SEGUNDA PARTE — Recorrido con bucles anidados.
"""
print("\nRECORRIDO ANIDADO\n")

for i in range(len(matriz)):
    for j in range(len(matriz[i])):
        print(f"  [{i}][{j}] = {matriz[i][j]}")

# El bucle de fuera elige la fila. El de dentro pinta cada celda de esa fila.
print("\nTABLERO\n")
tablero = [
    [" ", " ", " "],
    [" ", "X", " "],
    [" ", " ", "O"],
]
for fila in range(len(tablero)):
    for columna in range(len(tablero[fila])):
        print(f"[{tablero[fila][columna]}]", end="")
    print()

"""
TERCERA PARTE — Lista de alumnos: [nombre, nota1, nota2, nota3].
"""
print("\nCALIFICACIONES\n")

calificaciones = [
    ["Ana", 8.5, 9.0, 7.5],
    ["Luis", 7.0, 8.0, 8.5],
    ["Maria", 9.0, 9.5, 9.0],
]

print("Promedio por estudiante:")
for estudiante in calificaciones:
    nombre = estudiante[0]
    notas = estudiante[1:]
    promedio = sum(notas) / len(notas)
    print(f"  {nombre}: {promedio:.2f}")

"""
CUARTA PARTE — Modificar un valor interno.
"""
print("\nMODIFICAR CELDA\n")

calificaciones[1][2] = 9.0
print(f"Luis tras cambiar nota 2: {calificaciones[1]}")

print("\n¡FIN DEL PROGRAMA!\n")
