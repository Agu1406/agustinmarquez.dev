"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: separar los correos correctos y los incorrectos de
  emails_aula.txt en buenos_aula.txt y malos_aula.txt.
SOLUCION: parte por @; valida bloques no vacios y la extension de
  2 a 5 letras; una linea vacia o con otro formato va a malos.
"""


def _bloque_valido(bloque):
    if not bloque:
        return False
    for caracter in bloque:
        if not (
            "a" <= caracter <= "z"
            or caracter.isdigit()
            or caracter == "_"
        ):
            return False
    return True


def _parte_valida(parte):
    if not parte or parte.startswith(".") or parte.endswith(".") or ".." in parte:
        return False
    for bloque in parte.split("."):
        if not _bloque_valido(bloque):
            return False
    return True


def _correo_valido(linea):
    if linea.count("@") != 1:
        return False
    usuario, resto = linea.split("@")
    if resto.count(".") < 1:
        return False
    dominio, extension = resto.rsplit(".", 1)
    if not _parte_valida(usuario) or not _parte_valida(dominio):
        return False
    if not (2 <= len(extension) <= 5):
        return False
    for caracter in extension:
        if not ("a" <= caracter <= "z"):
            return False
    return True


def filtrar_correos(origen, buenos, malos):
    with open(origen, encoding="utf-8") as fichero:
        lineas = fichero.readlines()

    with open(buenos, "w", encoding="utf-8") as salida_buenos, open(
        malos, "w", encoding="utf-8"
    ) as salida_malos:
        for linea in lineas:
            correo = linea.rstrip("\n")
            if _correo_valido(correo):
                salida_buenos.write(correo + "\n")
            else:
                salida_malos.write(correo + "\n")


if __name__ == "__main__":
    filtrar_correos("emails_aula.txt", "buenos_aula.txt", "malos_aula.txt")
