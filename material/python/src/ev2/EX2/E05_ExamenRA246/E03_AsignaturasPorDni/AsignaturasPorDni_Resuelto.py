"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: leer dnis_aula.txt, validar cada DNI y escribir en
  informe_aula.txt el nombre y las asignaturas del alumno.
SOLUCION: normaliza el DNI, comprueba la letra con la tabla oficial
  y escribe nombre y asignaturas ordenadas si el alumno existe.
"""

from datos_aula import DATOS

LETRAS = "TRWAGMYFPDXBNJZSQVHLCKE"


def _dni_normalizado(linea):
    texto = linea.strip()
    if len(texto) == 9:
        numero, letra = texto[:8], texto[8]
    elif len(texto) == 10 and texto[8] in " -":
        numero, letra = texto[:8], texto[9]
    else:
        return None
    if not numero.isdigit() or letra not in LETRAS:
        return None
    if LETRAS[int(numero) % 23] != letra:
        return None
    return numero + letra


def asignaturas_por_dni(datos, origen, destino):
    asignaturas, estudiantes, _examenes = datos
    with open(origen, encoding="utf-8") as fichero:
        lineas = fichero.readlines()

    with open(destino, "w", encoding="utf-8") as salida:
        for linea in lineas:
            dni = _dni_normalizado(linea)
            if dni is None or dni not in estudiantes:
                continue
            nombre, codigos, _hechos = estudiantes[dni]
            nombres = []
            for codigo in codigos:
                if codigo in asignaturas:
                    nombres.append(asignaturas[codigo][0])
            nombres.sort()
            if nombres:
                salida.write(nombre + ";" + ";".join(nombres) + "\n")
            else:
                salida.write(nombre + "\n")


if __name__ == "__main__":
    asignaturas_por_dni(DATOS, "dnis_aula.txt", "informe_aula.txt")
