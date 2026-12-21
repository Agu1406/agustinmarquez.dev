"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: menu while True + break con opciones, bucles y consola.
SOLUCION: cada opcion usa for segun el caso; opcion 0 sale.
"""

while True:
    print()
    print("¡Menú del programa!")
    print("[1] - Sumar N enteros")
    print("[2] - Tabla de multiplicar")
    print("[3] - Par o impar (varios)")
    print("[0] - Salir")
    opcion = int(input("Introduce una opción => "))

    if opcion == 1:
        n = int(input("¿Cuántos enteros vas a sumar? => "))
        if n > 0:
            suma = 0
            for numero in range(1, n + 1):
                suma = suma + int(input("Entero " + str(numero) + " => "))
            print("Suma =", suma)
        else:
            print("N debe ser mayor que 0.")
    elif opcion == 2:
        t = int(input("Tabla del => "))
        for numero in range(1, 11):
            print(t, "x", numero, "=", t * numero)
    elif opcion == 3:
        k = int(input("¿Cuántos números? => "))
        if k > 0:
            for numero in range(1, k + 1):
                num = int(input("Número " + str(numero) + " => "))
                if num % 2 == 0:
                    print(num, "es par.")
                else:
                    print(num, "es impar.")
        else:
            print("La cantidad debe ser mayor que 0.")
    elif opcion == 0:
        print("Saliendo...")
        break
    else:
        print("Opción no válida.")
