"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: cifrado Cesar con desplazamiento (tambien negativo),
  conservar no-letras y contar letras cambiadas.
SOLUCION: normaliza el desplazamiento con modulo 26 (tambien negativo);
  desplaza mayusculas y minusculas por separado.
"""

desplazamiento = int(input("Introduce el desplazamiento => "))
mensaje = input("Introduce el mensaje => ")

resto = desplazamiento % 26
if resto < 0:
    resto += 26

cifrado = ""
cambiadas = 0

for caracter in mensaje:
    if "a" <= caracter <= "z":
        nueva = chr(ord("a") + (ord(caracter) - ord("a") + resto) % 26)
        cifrado += nueva
        cambiadas += 1
    elif "A" <= caracter <= "Z":
        nueva = chr(ord("A") + (ord(caracter) - ord("A") + resto) % 26)
        cifrado += nueva
        cambiadas += 1
    else:
        cifrado += caracter

print(f"Cifrado: {cifrado}")
print(f"Letras cambiadas: {cambiadas}")
