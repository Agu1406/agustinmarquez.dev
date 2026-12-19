"""
Escribe código Python para resolver los problemas que se plantean a continuación:

1. Implementar un programa de integración numérica que aproxime el valor de la integral de x^2 dx desde a hasta b con la fórmula:

∆x = (b −a)/n.

Suma desde i=0 hasta n-1 de: Delta x * (a + i * Delta x)^2
, donde Delta x = (b - a)/n. El valor de n lo proporcionamos nosotros: a mayor valor de n, mayor precisión en la aproximación. 
Este método de aproximación de integrales se basa en el cálculo del área de una serie de rectángulos.

Define:

(a) La función integralX2 con tres parámetros (a, b y n), que calcule el valor del sumatorio.
(b) Un programa que lea los valores de los parámetros por teclado y muestre el resultado.

Ejemplo: para los valores a = 0, b = 10 y n = 10000, el resultado ha de ser 333.283335.
"""

def integralX2(a, b, n):
    # Obtenemos el delta de X.
    delta_x = (b - a) / n

    # Creamos la variable "sumatorio" para guardar la suma.
    sumatorio = 0.0

    for i in range(n):
        resultado = delta_x * ((a + i * delta_x)) ** 2

        sumatorio += resultado

    return sumatorio

continuar = True

while continuar:
    try:
        a = float(input("Introduce el valor de \"a\" => "))
        b = float(input("Introduce el valor de \"b\" => "))
        n = int(input("Introduce el valor de \"n\" => "))

        resultado = integralX2(a, b, n)

        print(f"El sumatorio de {a}, {b}, y {n} utilizando la formula es: {resultado}")
    except ValueError as error:
        print(f"{error}")
        respuesta = input("¿Desea salir del programa? Si = S, No = N, Elige una opción => ")

        if respuesta == "S" or respuesta == "s":
            continuar = False