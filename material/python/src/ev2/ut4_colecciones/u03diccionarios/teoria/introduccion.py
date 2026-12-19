"""
U01 — Introduccion a diccionarios.

OBJETIVO:
  - Crear pares clave -> valor (como HashMap / Dictionary).
  - Leer con dict[clave] y con get (seguro).
  - Comprobar claves con in y consultar len().

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
"""

print("\n¡INICIO DEL PROGRAMA!\n")
"""
PRIMERA PARTE — Crear y leer.
"""
print("CREAR Y LEER\n")

# CLAVE => ["Ana"]["Luis"]["Marta"]
# VALOR => [ 20  ][  22 ][  19  ]
edades = {}
edades["Ana"] = 20
edades["Luis"] = 22
edades["Marta"] = 19
print(f"Diccionario: {edades}")
print(f"Edad de Luis: {edades['Luis']}")
print(f"Numero de personas: {len(edades)}")

"""
SEGUNDA PARTE — get y clave inexistente.
"""
print("\nget()\n")

print(f"get('Ana'): {edades.get('Ana')}")
print(f"get('Pedro', 'No disponible'): {edades.get('Pedro', 'No disponible')}")
# Si la clave no existe y no hay valor por defecto, get devuelve None.
resultado = edades.get("Pedro")
if resultado is None:
    print("No existe Pedro en el diccionario.")
else:
    print(f"La edad de Pedro es {resultado}")
# edades['Pedro']  # KeyError si la clave no existe

"""
TERCERA PARTE — in (equivale a containsKey).
"""
print("\nCLAVE IN DICT\n")

print(f"'Luis' in edades -> {'Luis' in edades}")
print(f"'Pedro' in edades -> {'Pedro' in edades}")

print("\n¡FIN DEL PROGRAMA!\n")
