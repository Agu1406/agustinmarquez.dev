"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Adivina un numero 1-50 con 7 intentos.
"""

import random

secreto = random.randint(1, 50)
max_intentos = 7
acertado = False

print("He pensado un numero entre 1 y 50. Tienes", max_intentos, "intentos.")

for intento in range(1, max_intentos + 1):
    numero = int(input("Intento " + str(intento) + " => "))

    if numero == secreto:
        print("Correcto. Has ganado.")
        acertado = True
        break
    elif numero < secreto:
        print("El secreto es mayor.")
    else:
        print("El secreto es menor.")

if not acertado:
    print("Has perdido. El numero era " + str(secreto) + ".")
