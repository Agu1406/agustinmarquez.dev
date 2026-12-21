"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: sustituir los huecos {{variable}} de texto_aula.txt y
  devolver los nombres que no esten en el diccionario.
SOLUCION: recorre el texto buscando {{ y }}; acepta solo letras,
  digitos y guion bajo; si falta la clave, conserva el hueco.
"""


def _nombre_valido(nombre):
    if not nombre:
        return False
    for caracter in nombre:
        if not (
            "a" <= caracter <= "z"
            or "A" <= caracter <= "Z"
            or caracter.isdigit()
            or caracter == "_"
        ):
            return False
    return True


def sustituir_campos(origen, valores, destino):
    with open(origen, encoding="utf-8") as fichero:
        texto = fichero.read()

    trozos = []
    faltan = []
    indice = 0
    while indice < len(texto):
        inicio = texto.find("{{", indice)
        if inicio < 0:
            trozos.append(texto[indice:])
            break
        trozos.append(texto[indice:inicio])
        cierre = texto.find("}}", inicio + 2)
        if cierre < 0:
            trozos.append(texto[inicio:])
            break
        nombre = texto[inicio + 2 : cierre]
        if not _nombre_valido(nombre):
            trozos.append(texto[inicio : cierre + 2])
        elif nombre in valores:
            trozos.append(str(valores[nombre]))
        else:
            trozos.append(texto[inicio : cierre + 2])
            if nombre not in faltan:
                faltan.append(nombre)
        indice = cierre + 2

    with open(destino, "w", encoding="utf-8") as salida:
        salida.write("".join(trozos))

    if faltan:
        return faltan
    return None


if __name__ == "__main__":
    valores = {"nombre": "Marta", "aula": "B2", "hora": "09:00"}
    faltan = sustituir_campos("texto_aula.txt", valores, "aviso_aula.txt")
    print(faltan)
