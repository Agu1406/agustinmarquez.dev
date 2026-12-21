"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: leer enteros positivos hasta uno negativo; contar cuántos terminan en 3.
SOLUCION: ver codigo.
"""

contador = 0

while True:
    numero = int(input("Introduce un número => "))

    # Comprobar negativo primero (corta la secuencia sin contarlo)
    if numero < 0:
        print("¡Fin del bucle!")
        break
    if numero % 10 == 3:
        contador = contador + 1

print(f"¡Un total de {contador} números ingresados acababan en tres!")
