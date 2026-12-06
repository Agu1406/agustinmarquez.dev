"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: PythonPaint — matriz 11x11, cabezal, modos pintar/borrar/mover,
  rotacion antihoraria, espejo horizontal y limpiar.
SOLUCION: el cabezal va en variables aparte; al mover, primero aplica
  pintar/borrar en la casilla actual; bordes con * son muro; q termina.
"""

TAMANO = 11


def limpiar_tablero(tablero):
    for fila in range(TAMANO):
        for columna in range(TAMANO):
            if (
                fila == 0
                or fila == TAMANO - 1
                or columna == 0
                or columna == TAMANO - 1
            ):
                tablero[fila][columna] = "*"
            else:
                tablero[fila][columna] = " "


def aplicar_modo_antes_de_mover(tablero, fila, columna, modo):
    if modo == "P":
        tablero[fila][columna] = "x"
    elif modo == "B":
        tablero[fila][columna] = " "


def rotar_antihorario(tablero):
    auxiliar = [[" "] * TAMANO for _ in range(TAMANO)]
    for fila in range(TAMANO):
        for columna in range(TAMANO):
            auxiliar[fila][columna] = tablero[columna][TAMANO - 1 - fila]
    for fila in range(TAMANO):
        for columna in range(TAMANO):
            tablero[fila][columna] = auxiliar[fila][columna]


def espejo_horizontal(tablero):
    auxiliar = [[" "] * TAMANO for _ in range(TAMANO)]
    for fila in range(TAMANO):
        for columna in range(TAMANO):
            auxiliar[fila][columna] = tablero[fila][TAMANO - 1 - columna]
    for fila in range(TAMANO):
        for columna in range(TAMANO):
            tablero[fila][columna] = auxiliar[fila][columna]


def imprimir_tablero(tablero, fila_cabezal, columna_cabezal, modo):
    for fila in range(TAMANO):
        linea = ""
        for columna in range(TAMANO):
            if fila == fila_cabezal and columna == columna_cabezal:
                linea += modo + " "
            else:
                linea += tablero[fila][columna] + " "
        print(linea)


def imprimir_menu():
    print("a. Izquierda")
    print("d. Derecha")
    print("s. Abajo")
    print("w. Arriba")
    print("p. Pintar")
    print("b. Borrar")
    print("m. Mover")
    print("r. Rotar sentido antihorario")
    print("e. Espejo horizontal")
    print("l. Limpiar tablero")
    print("q. Salir")


tablero = [[" "] * TAMANO for _ in range(TAMANO)]
limpiar_tablero(tablero)
fila_cabezal = TAMANO // 2
columna_cabezal = TAMANO // 2
modo = "M"

while True:
    imprimir_tablero(tablero, fila_cabezal, columna_cabezal, modo)
    imprimir_menu()
    opcion = input()[0]

    if opcion == "q":
        break
    elif opcion == "a":
        aplicar_modo_antes_de_mover(tablero, fila_cabezal, columna_cabezal, modo)
        if columna_cabezal > 1:
            columna_cabezal -= 1
    elif opcion == "d":
        aplicar_modo_antes_de_mover(tablero, fila_cabezal, columna_cabezal, modo)
        if columna_cabezal < TAMANO - 2:
            columna_cabezal += 1
    elif opcion == "w":
        aplicar_modo_antes_de_mover(tablero, fila_cabezal, columna_cabezal, modo)
        if fila_cabezal > 1:
            fila_cabezal -= 1
    elif opcion == "s":
        aplicar_modo_antes_de_mover(tablero, fila_cabezal, columna_cabezal, modo)
        if fila_cabezal < TAMANO - 2:
            fila_cabezal += 1
    elif opcion == "p":
        modo = "P"
    elif opcion == "b":
        modo = "B"
    elif opcion == "m":
        modo = "M"
    elif opcion == "r":
        rotar_antihorario(tablero)
    elif opcion == "e":
        espejo_horizontal(tablero)
    elif opcion == "l":
        limpiar_tablero(tablero)
