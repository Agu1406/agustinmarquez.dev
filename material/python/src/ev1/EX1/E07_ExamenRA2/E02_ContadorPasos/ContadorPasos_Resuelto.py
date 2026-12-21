"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Contador de pasos con centinela 0.
"""

dias = 0
total = 0
maximo = 0

pasos = int(input())
while pasos != 0:
    if pasos < 0:
        print("Ignorado")
    else:
        dias = dias + 1
        total = total + pasos
        if dias == 1 or pasos > maximo:
            maximo = pasos
    pasos = int(input())

if dias == 0:
    print("Sin datos")
else:
    media = total / dias
    print("Dias:", dias)
    print("Total:", total)
    print(f"Media: {media:.1f}")
    print("Maximo:", maximo)
