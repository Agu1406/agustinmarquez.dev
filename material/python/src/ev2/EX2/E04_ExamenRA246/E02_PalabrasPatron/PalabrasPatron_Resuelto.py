"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: recoger palabras de 3 a 11 letras minusculas que empiezan y
  terminan en vocal, centrarlas con puntos y sumar sus caracteres.
SOLUCION: separa secuencias de a-z; acepta longitud 3 a 11 y vocal en
  los dos extremos; centra con str.center y escribe el total al final.
"""

VOCALES = "aeiou"


def recuperar_palabras(origen, destino):
    with open(origen, encoding="utf-8") as fichero:
        texto = fichero.read()

    palabras = []
    actual = []
    for caracter in texto:
        if "a" <= caracter <= "z":
            actual.append(caracter)
        else:
            if actual:
                palabra = "".join(actual)
                if (
                    3 <= len(palabra) <= 11
                    and palabra[0] in VOCALES
                    and palabra[-1] in VOCALES
                ):
                    palabras.append(palabra)
                actual = []
    if actual:
        palabra = "".join(actual)
        if (
            3 <= len(palabra) <= 11
            and palabra[0] in VOCALES
            and palabra[-1] in VOCALES
        ):
            palabras.append(palabra)

    total = 0
    with open(destino, "w", encoding="utf-8") as salida:
        for palabra in palabras:
            salida.write(palabra.center(15, ".") + "\n")
            total += len(palabra)
        salida.write(f"Total caracteres:{total:8d}\n")


if __name__ == "__main__":
    recuperar_palabras("texto_aula.txt", "palabras_aula.txt")
