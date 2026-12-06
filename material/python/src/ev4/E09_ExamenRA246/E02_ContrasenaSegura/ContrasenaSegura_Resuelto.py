"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: comprobar una contraseña carácter a carácter: longitud,
  mayuscula, minuscula, digito y sin espacios.
SOLUCION: un recorrido marca banderas; si todas se cumplen,
  Contraseña segura; si no, lista solo las reglas rotas en orden.
"""

contrasena = input()

tiene_mayuscula = False
tiene_minuscula = False
tiene_numero = False
tiene_espacio = False

for letra in contrasena:
    if letra.isupper():
        tiene_mayuscula = True
    elif letra.islower():
        tiene_minuscula = True
    elif letra.isdigit():
        tiene_numero = True
    elif letra == " ":
        tiene_espacio = True

es_segura = (
    len(contrasena) >= 8
    and tiene_mayuscula
    and tiene_minuscula
    and tiene_numero
    and not tiene_espacio
)

if es_segura:
    print("Contraseña segura")
else:
    print("Contraseña débil:")
    if len(contrasena) < 8:
        print("- Tiene menos de 8 caracteres")
    if not tiene_mayuscula:
        print("- Le falta una mayúscula")
    if not tiene_minuscula:
        print("- Le falta una minúscula")
    if not tiene_numero:
        print("- Le falta un número")
    if tiene_espacio:
        print("- Tiene espacios")
