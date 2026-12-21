"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: menu con pares en rango, factorial y media de positivos.
SOLUCION: ver codigo.
"""

while True:
    print()
    print("¡Menú del programa!")
    print("[1] - Contar pares en un rango")
    print("[2] - Factorial de un natural")
    print("[3] - Media de positivos (centinela 0)")
    print("[0] - Salir")
    opcion = int(input("Introduce una opción => "))

    if opcion == 1:
        inicio = int(input("Inicio => "))
        fin = int(input("Fin => "))

        if inicio > fin:
            aux = inicio
            inicio = fin
            fin = aux

        pares = 0
        for numero in range(inicio, fin + 1):
            if numero % 2 == 0:
                pares = pares + 1
        print("Pares en [" + str(inicio) + ", " + str(fin) + "]:", pares)

    elif opcion == 2:
        n = int(input("n => "))

        if n < 0:
            print("Error: n debe ser >= 0.")
        else:
            resultado = 1
            for numero in range(2, n + 1):
                resultado = resultado * numero
            print(str(n) + "! =", resultado)

    elif opcion == 3:
        suma = 0.0
        cantidad = 0

        print("Introduce positivos. 0 para terminar.")
        valor = float(input("Número => "))

        while valor != 0:
            if valor < 0:
                print("Se ignoran los negativos.")
            else:
                suma = suma + valor
                cantidad = cantidad + 1
            valor = float(input("Número => "))

        if cantidad == 0:
            print("No hubo números positivos.")
        else:
            media = suma / cantidad
            print("Media:", media)

    elif opcion == 0:
        print("Saliendo...")
        break

    else:
        print("Opción no válida.")
