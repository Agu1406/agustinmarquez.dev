"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Simplifica una fraccion con MCD (Euclides).
"""


def mcd(a, b):
    if a < 0:
        a = -a
    if b < 0:
        b = -b
    while b != 0:
        resto = a % b
        a = b
        b = resto
    return a


numerador = int(input())
denominador = int(input())

if denominador == 0:
    print("Fraccion no valida")
else:
    # Signo solo en el numerador
    if denominador < 0:
        numerador = -numerador
        denominador = -denominador

    divisor = mcd(numerador, denominador)
    numerador = numerador // divisor
    denominador = denominador // divisor

    print(str(numerador) + "/" + str(denominador))
