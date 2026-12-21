"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: leer dnis_aula.txt, validar cada DNI y escribir en
  informe_aula.txt el nombre y las asignaturas del alumno.
"""

from datos_aula import DATOS

# TODO: asignaturas_por_dni(datos, origen, destino)
# TODO: aceptar letra pegada, con espacio o con guion
# TODO: comprobar la letra con el resto entre 23
# TODO: ordenar las asignaturas y omitir DNI incorrectos o desconocidos


def asignaturas_por_dni(datos, origen, destino):
    raise NotImplementedError("Ejercicio 3 pendiente")


if __name__ == "__main__":
    asignaturas_por_dni(DATOS, "dnis_aula.txt", "informe_aula.txt")
