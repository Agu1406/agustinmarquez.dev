"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: sustituir los huecos {{variable}} de texto_aula.txt y
  devolver los nombres que no esten en el diccionario.
"""

# TODO: sustituir_campos(origen, valores, destino)
# TODO: dejar el hueco si falta la variable y apuntar el nombre una sola vez
# TODO: devolver None si no falta ninguna


def sustituir_campos(origen, valores, destino):
    raise NotImplementedError("Ejercicio 2 pendiente")


if __name__ == "__main__":
    valores = {"nombre": "Marta", "aula": "B2", "hora": "09:00"}
    faltan = sustituir_campos("texto_aula.txt", valores, "aviso_aula.txt")
    print(faltan)
