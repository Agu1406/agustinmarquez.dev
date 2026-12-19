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

# TODO:
