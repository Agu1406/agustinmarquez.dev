"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: N sumas aleatorias (3 operandos); pierde con N // 2 errores.
SOLUCION: ver codigo.
"""

import random

n = int(input("¿Cuántas sumas quieres practicar? (2-50) => "))

if n < 2 or n > 50:
    print("Error: N debe estar entre 2 y 50.")
else:
    limite_errores = n // 2
    errores = 0
    ganado = True

    for numero in range(1, n + 1):
        a = random.randint(10, 100)
        b = random.randint(10, 100)
        c = random.randint(10, 100)
        suma_correcta = a + b + c

        print()
        print("Suma", numero, "de", str(n) + ":")
        respuesta = int(input(str(a) + " + " + str(b) + " + " + str(c) + " = ? => "))

        if respuesta == suma_correcta:
            print("Correcto.")
        else:
            errores = errores + 1
            print("Incorrecto. Era", str(suma_correcta) + ".")
            print("Errores:", errores, "/", limite_errores)

            if errores >= limite_errores:
                print("Has perdido: demasiados errores.")
                ganado = False
                break

    if ganado:
        print()
        print("Has ganado: completaste las", n, "sumas.")
