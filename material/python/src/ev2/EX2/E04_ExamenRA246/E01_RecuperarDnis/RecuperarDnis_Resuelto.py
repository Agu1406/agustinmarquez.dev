"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: leer texto_aula.txt, normalizar los DNI y escribir dnis_aula.txt
  con el recuento de los que cambian de forma.
SOLUCION: recorre el texto buscando 8 digitos y una letra mayuscula, con
  espacio o guion opcional; descarta si detras sigue un digito o una letra.
"""


def recuperar_dnis(origen, destino):
    with open(origen, encoding="utf-8") as fichero:
        texto = fichero.read()

    hallados = []
    indice = 0
    while indice < len(texto):
        if not texto[indice].isdigit():
            indice += 1
            continue
        fin_digitos = indice
        while fin_digitos < len(texto) and texto[fin_digitos].isdigit():
            fin_digitos += 1
        if fin_digitos - indice != 8:
            indice = fin_digitos
            continue
        cursor = fin_digitos
        if cursor < len(texto) and texto[cursor] in " -":
            cursor += 1
        if cursor >= len(texto) or not ("A" <= texto[cursor] <= "Z"):
            indice = fin_digitos
            continue
        siguiente = cursor + 1
        if siguiente < len(texto) and (
            texto[siguiente].isdigit() or texto[siguiente].isalpha()
        ):
            indice = fin_digitos
            continue
        original = texto[indice:siguiente]
        normalizado = texto[indice:fin_digitos] + texto[cursor]
        hallados.append((normalizado, original))
        indice = siguiente

    cambiados = 0
    with open(destino, "w", encoding="utf-8") as salida:
        for normalizado, original in hallados:
            salida.write(f"{normalizado}:{original}\n")
            if original != normalizado:
                cambiados += 1
        salida.write(">>>>>>>>>>\n")
        salida.write(f"Normalizados:{cambiados:3d}, Total:{len(hallados):3d}\n")


if __name__ == "__main__":
    recuperar_dnis("texto_aula.txt", "dnis_aula.txt")
