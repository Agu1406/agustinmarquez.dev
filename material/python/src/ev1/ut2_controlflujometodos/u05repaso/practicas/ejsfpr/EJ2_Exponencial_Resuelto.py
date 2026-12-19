def exponencial(a, n):
    
    sumatorio = 1.0
    termino = 1.0

    for numero in range(1, n + 1):

        termino = (termino * a) / numero

        sumatorio += termino

    return sumatorio

resultado = exponencial(2.5, 100)
print(f"¡El resultado de \"a\" con valor 2,5 y \"n\" de 100 es {resultado}")