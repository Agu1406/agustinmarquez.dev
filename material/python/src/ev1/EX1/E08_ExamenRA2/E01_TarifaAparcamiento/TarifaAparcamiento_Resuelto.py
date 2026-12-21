"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: tarifa de aparcamiento con minutos gratis, tope y etiqueta CERO.
SOLUCION: si minutos > 15 cobra la estancia entera x0.04; tope 18;
  luego mitad si etiqueta CERO.
"""

minutos = int(input())
etiqueta_cero = int(input())

if minutos < 0 or (etiqueta_cero != 0 and etiqueta_cero != 1):
    print("Datos no válidos")
else:
    importe = 0.0
    if minutos > 15:
        importe = minutos * 0.04
        if importe > 18:
            importe = 18
    if etiqueta_cero == 1:
        importe = importe / 2
    print(f"Importe: {importe:.2f} €")
