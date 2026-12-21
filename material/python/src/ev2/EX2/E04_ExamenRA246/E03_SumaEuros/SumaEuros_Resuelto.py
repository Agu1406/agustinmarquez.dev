"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: localizar importes validos en euros, escribirlos con dos
  decimales y anadir la suma al final del fichero de salida.
SOLUCION: busca digitos no pegados a letra o digito, exige coma, dos
  decimales y el simbolo del euro; descarta lo que pase de 9999,99.
"""


def _importe_en(texto, indice):
    if indice > 0 and (texto[indice - 1].isalnum()):
        return None
    cursor = indice
    while cursor < len(texto) and texto[cursor].isdigit():
        cursor += 1
    enteros = cursor - indice
    if enteros < 1 or enteros > 4:
        return None
    if cursor >= len(texto) or texto[cursor] != ",":
        return None
    cursor += 1
    if cursor + 2 > len(texto) or not texto[cursor : cursor + 2].isdigit():
        return None
    if cursor + 2 < len(texto) and texto[cursor + 2].isdigit():
        return None
    cursor += 2
    if cursor >= len(texto) or texto[cursor] != "€":
        return None
    bruto = texto[indice:cursor]
    valor = float(bruto.replace(",", "."))
    if valor > 9999.99:
        return None
    return valor, cursor + 1


def calcular_suma(origen, destino):
    with open(origen, encoding="utf-8") as fichero:
        texto = fichero.read()

    importes = []
    indice = 0
    while indice < len(texto):
        if texto[indice].isdigit():
            hallado = _importe_en(texto, indice)
            if hallado is not None:
                valor, siguiente = hallado
                importes.append(valor)
                indice = siguiente
                continue
        indice += 1

    suma = 0.0
    with open(destino, "w", encoding="utf-8") as salida:
        for valor in importes:
            salida.write(f"{valor:10.2f}€\n")
            suma += valor
        salida.write("-----------\n")
        salida.write(f"{suma:10.2f}€\n")


if __name__ == "__main__":
    calcular_suma("texto_aula.txt", "cuentas_aula.txt")
