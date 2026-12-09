"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Menu: maximo de N, contar vocales y tabla 1-12.
"""

while True:
    print()
    print("[1] Maximo de N enteros")
    print("[2] Contar vocales de una palabra")
    print("[3] Tabla del n (1 al 12)")
    print("[0] - Salir")
    opcion = int(input("Opcion => "))

    if opcion == 1:
        n = int(input("N => "))
        if n <= 0:
            print("N debe ser mayor que 0.")
        else:
            maximo = int(input("Numero 1 => "))
            for numero in range(2, n + 1):
                valor = int(input("Numero " + str(numero) + " => "))
                if valor > maximo:
                    maximo = valor
            print("Maximo:", maximo)
    elif opcion == 2:
        palabra = input("Palabra => ")
        vocales = 0
        for c in palabra:
            if c == "a" or c == "e" or c == "i" or c == "o" or c == "u" \
                    or c == "A" or c == "E" or c == "I" or c == "O" or c == "U":
                vocales = vocales + 1
        print("Vocales:", vocales)
    elif opcion == 3:
        n = int(input("n => "))
        for numero in range(1, 13):
            print(str(n) + " x " + str(numero) + " = " + str(n * numero))
    elif opcion == 0:
        print("Hasta luego.")
        break
    else:
        print("Opcion no valida.")
