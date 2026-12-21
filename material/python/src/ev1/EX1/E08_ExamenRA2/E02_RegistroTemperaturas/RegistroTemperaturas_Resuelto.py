"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: lecturas hasta centinela 999; media, maxima y alertas.
SOLUCION: la maxima arranca con la primera lectura; alerta si > 35 o < 2;
  media con division real.
"""

lecturas = 0
suma = 0
maxima = 0
alertas = 0

temperatura = int(input())
while temperatura != 999:
    if lecturas == 0 or temperatura > maxima:
        maxima = temperatura
    lecturas += 1
    suma += temperatura
    if temperatura > 35 or temperatura < 2:
        alertas += 1
    temperatura = int(input())

if lecturas == 0:
    print("Sin lecturas")
else:
    print(f"Lecturas: {lecturas}")
    print(f"Media: {suma / lecturas:.1f}")
    print(f"Máxima: {maxima}")
    print(f"Alertas: {alertas}")
