"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Suma enteros hasta alcanzar o superar un limite.
"""

limite = int(input("Limite positivo => "))

if limite <= 0:
    print("Error: el limite debe ser positivo.")
else:
    suma = 0
    cantidad = 0

    while suma < limite:
        n = int(input("Numero => "))
        suma = suma + n
        cantidad = cantidad + 1

    print("Suma final:", suma)
    print("Numeros leidos:", cantidad)
    if suma == limite:
        print("Se igualo el limite exactamente.")
    else:
        print("Se supero el limite.")
