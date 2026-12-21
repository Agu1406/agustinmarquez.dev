"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: leer n notas en una lista; si n == 0 mostrar Sin notas;
  si no, media, maximo, minimo, por encima de la media y notas ordenadas.
SOLUCION: un recorrido calcula suma, max y min; otro cuenta estrictamente
  por encima de la media; sorted para la linea final.
"""

n = int(input())

if n == 0:
    print("Sin notas")
else:
    notas = []
    suma = 0
    for _ in range(n):
        nota = int(input())
        notas.append(nota)
        suma += nota

    media = suma / n
    maxima = max(notas)
    minima = min(notas)

    por_encima = 0
    for nota in notas:
        if nota > media:
            por_encima += 1

    ordenadas = sorted(notas)
    texto_ordenadas = " ".join(str(nota) for nota in ordenadas)

    print(f"Media: {media:.1f}")
    print(f"Máxima: {maxima}")
    print(f"Mínima: {minima}")
    print(f"Por encima de la media: {por_encima}")
    print(f"Ordenadas: {texto_ordenadas}")
