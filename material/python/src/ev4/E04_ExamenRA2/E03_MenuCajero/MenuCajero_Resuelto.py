"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: menu while True + break y saldo de cajero.
SOLUCION: ver codigo.
"""

saldo = 1000.0

while True:
    print()
    print("[1] Consultar saldo")
    print("[2] Ingresar")
    print("[3] Retirar")
    print("[0] - Salir")
    opcion = int(input("Opcion => "))

    if opcion == 1:
        print("Saldo:", saldo)
    elif opcion == 2:
        cantidad = float(input("Cantidad a ingresar => "))
        if cantidad > 0:
            saldo = saldo + cantidad
            print("Nuevo saldo:", saldo)
        else:
            print("La cantidad debe ser mayor que 0.")
    elif opcion == 3:
        cantidad = float(input("Cantidad a retirar => "))
        if cantidad <= 0:
            print("La cantidad debe ser mayor que 0.")
        elif cantidad > saldo:
            print("Saldo insuficiente.")
        else:
            saldo = saldo - cantidad
            print("Nuevo saldo:", saldo)
    elif opcion == 0:
        print("Hasta luego.")
        break
    else:
        print("Opcion no valida.")
