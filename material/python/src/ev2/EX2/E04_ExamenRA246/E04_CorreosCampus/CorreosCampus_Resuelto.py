"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: extraer los correos del campus y escribir cada uno con el
  numero de linea en la que aparece.
SOLUCION: en cada linea busca nombre.apellido, digitos opcionales, @,
  alu. opcional y campus.es; rechaza si el correo va pegado a otra letra.
"""


def _solo_minusculas(texto):
    if not texto:
        return False
    for caracter in texto:
        if not ("a" <= caracter <= "z"):
            return False
    return True


def _correo_en(linea, indice):
    if indice > 0 and (linea[indice - 1].isalnum() or linea[indice - 1] == "."):
        return None
    punto = linea.find(".", indice)
    if punto <= indice:
        return None
    nombre = linea[indice:punto]
    if not _solo_minusculas(nombre):
        return None
    cursor = punto + 1
    inicio_apellido = cursor
    while cursor < len(linea) and "a" <= linea[cursor] <= "z":
        cursor += 1
    if cursor == inicio_apellido:
        return None
    while cursor < len(linea) and linea[cursor].isdigit():
        cursor += 1
    if not linea.startswith("@", cursor):
        return None
    cursor += 1
    if linea.startswith("alu.", cursor):
        cursor += 4
    if not linea.startswith("campus.es", cursor):
        return None
    fin = cursor + len("campus.es")
    if fin < len(linea) and (linea[fin].isalnum() or linea[fin] == "."):
        return None
    return linea[indice:fin], fin


def recuperar_correos(origen, destino):
    with open(origen, encoding="utf-8") as fichero:
        lineas = fichero.readlines()

    with open(destino, "w", encoding="utf-8") as salida:
        numero = 1
        for linea in lineas:
            indice = 0
            while indice < len(linea):
                if "a" <= linea[indice] <= "z":
                    hallado = _correo_en(linea, indice)
                    if hallado is not None:
                        correo, siguiente = hallado
                        salida.write(f"{numero}:{correo}\n")
                        indice = siguiente
                        continue
                indice += 1
            numero += 1


if __name__ == "__main__":
    recuperar_correos("texto_aula.txt", "correos_aula.txt")
