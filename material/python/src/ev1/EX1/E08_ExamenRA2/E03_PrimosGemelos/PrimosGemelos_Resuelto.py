"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: funcion es_primo y parejas de primos gemelos en un intervalo.
SOLUCION: divisores hasta la raiz; el bucle para en p + 2 <= b
  para que la pareja entera quede dentro.
"""


def es_primo(n):
    if n < 2:
        return False
    divisor = 2
    while divisor * divisor <= n:
        if n % divisor == 0:
            return False
        divisor += 1
    return True


extremo_a = int(input())
extremo_b = int(input())

if extremo_a > extremo_b:
    print("Intervalo no válido")
else:
    parejas = 0
    for primo in range(extremo_a, extremo_b - 1):
        if es_primo(primo) and es_primo(primo + 2):
            print(f"{primo} {primo + 2}")
            parejas += 1
    print(f"Parejas: {parejas}")
