"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Cuenta y suma multiplos de un divisor en un rango.
"""

inicio = int(input("Inicio => "))
fin = int(input("Fin => "))
divisor = int(input("Divisor => "))

if divisor == 0:
    print("Error: el divisor no puede ser 0.")
else:
    if inicio > fin:
        aux = inicio
        inicio = fin
        fin = aux

    contador = 0
    suma = 0
    for numero in range(inicio, fin + 1):
        if numero % divisor == 0:
            contador = contador + 1
            suma = suma + numero

    print("Multiplos encontrados:", contador)
    print("Suma de multiplos:", suma)
