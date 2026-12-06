"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Calcula IMC, clasifica y muestra conversion a int.
"""

peso = float(input("Peso (kg) => "))
altura = float(input("Altura (m) => "))

imc = peso / (altura * altura)

if imc < 18.5:
    categoria = "Bajo peso"
elif imc < 25:
    categoria = "Normal"
elif imc < 30:
    categoria = "Sobrepeso"
else:
    categoria = "Obesidad"

# Conversion a int: se pierden los decimales (truncado)
imc_entero = int(imc)

print("IMC:", imc)
print("Categoria:", categoria)
print("IMC truncado (int):", imc_entero)
