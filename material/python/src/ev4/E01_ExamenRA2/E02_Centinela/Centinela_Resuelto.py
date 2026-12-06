"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: bucle con centinela, validacion de rango, clasificacion de notas y estadisticas.
SOLUCION: ver codigo.
"""

cantidad = 0
suma = 0.0
suspensos = 0
aprobados = 0
notables = 0
sobresalientes = 0

print("Introduce notas [0-10]. -1 para terminar.")

nota = float(input("Nota => "))

while nota != -1:
    if nota < 0 or nota > 10:
        print("Nota fuera de rango. Intentalo de nuevo.")
    else:
        cantidad = cantidad + 1
        suma = suma + nota

        if nota < 5:
            suspensos = suspensos + 1
        elif nota < 7:
            aprobados = aprobados + 1
        elif nota < 9:
            notables = notables + 1
        else:
            sobresalientes = sobresalientes + 1

    nota = float(input("Nota => "))

print()
if cantidad == 0:
    print("No se introdujo ninguna nota valida.")
else:
    media = suma / cantidad
    print("Notas leidas:", cantidad)
    print("Media:", media)
    print("Suspensos:", suspensos)
    print("Aprobados:", aprobados)
    print("Notables:", notables)
    print("Sobresalientes:", sobresalientes)
