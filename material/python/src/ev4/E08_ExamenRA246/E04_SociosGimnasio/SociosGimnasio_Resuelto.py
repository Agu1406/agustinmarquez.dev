"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Socio base y subclases basico / premium / estudiante;
  listado, total y quien mas paga.
SOLUCION: cada subclase calcula importe(); premium aplica 10 % si meses >= 12;
  estudiante cobra 18 hasta 10 meses y 25 el resto.
"""

from abc import ABC, abstractmethod


class Socio(ABC):
    def __init__(self, nombre, meses):
        self.nombre = nombre
        self.meses = meses

    @abstractmethod
    def importe(self):
        pass

    @abstractmethod
    def modalidad(self):
        pass


class SocioBasico(Socio):
    def importe(self):
        return self.meses * 25.0

    def modalidad(self):
        return "básico"


class SocioPremium(Socio):
    def importe(self):
        bruto = self.meses * 40.0
        if self.meses >= 12:
            return bruto * 0.90
        return bruto

    def modalidad(self):
        return "premium"


class SocioEstudiante(Socio):
    def importe(self):
        meses_estudiante = min(self.meses, 10)
        meses_basico = self.meses - meses_estudiante
        return meses_estudiante * 18.0 + meses_basico * 25.0

    def modalidad(self):
        return "estudiante"


n = int(input("Introduce el numero de socios => "))
socios = []

for _ in range(n):
    tipo = input("Introduce la modalidad (B/P/E) => ")
    nombre = input("Introduce el nombre => ")
    meses = int(input("Introduce los meses => "))

    if tipo == "B":
        socios.append(SocioBasico(nombre, meses))
    elif tipo == "P":
        socios.append(SocioPremium(nombre, meses))
    else:
        socios.append(SocioEstudiante(nombre, meses))

total = 0.0
mayor = socios[0]
importe_mayor = mayor.importe()

for actual in socios:
    importe = actual.importe()
    if actual.meses == 1:
        etiqueta_mes = "1 mes"
    else:
        etiqueta_mes = f"{actual.meses} meses"

    print(f"{actual.nombre} ({actual.modalidad()}, {etiqueta_mes}): {importe:.2f} €")
    total += importe

    if importe > importe_mayor:
        mayor = actual
        importe_mayor = importe

print(f"Total: {total:.2f} €")
print(f"Socio que más paga: {mayor.nombre}")
