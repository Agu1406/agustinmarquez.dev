"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: centinela, if y contadores de edades por grupo.
SOLUCION: ver codigo.
"""

cantidad = 0
suma = 0.0
ninos = 0
adolescentes = 0
adultos = 0
mayores = 0

print("Introduce edades [0-120]. -1 para terminar.")
edad = int(input("Edad => "))

while edad != -1:
    if edad < 0 or edad > 120:
        print("Edad no valida. Intentalo de nuevo.")
    else:
        cantidad = cantidad + 1
        suma = suma + edad

        if edad <= 12:
            ninos = ninos + 1
        elif edad <= 17:
            adolescentes = adolescentes + 1
        elif edad <= 64:
            adultos = adultos + 1
        else:
            mayores = mayores + 1

    edad = int(input("Edad => "))

print()
if cantidad == 0:
    print("No se introdujo ninguna edad valida.")
else:
    media = suma / cantidad
    print("Edades leidas:", cantidad)
    print("Media:", media)
    print("Ninos:", ninos)
    print("Adolescentes:", adolescentes)
    print("Adultos:", adultos)
    print("Mayores:", mayores)
