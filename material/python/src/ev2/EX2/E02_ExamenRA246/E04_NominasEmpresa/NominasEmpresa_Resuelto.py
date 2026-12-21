"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Empleado base y subclases fijo / por horas / comercial;
  lista polimorfica, total y mayor salario.
SOLUCION: fijo = base; por horas = 160 a precio y el resto a 1,5;
  comercial = base + 5 % ventas; empate en mayor -> el primero.
"""

from abc import ABC, abstractmethod


class Empleado(ABC):
    def __init__(self, nombre):
        self.nombre = nombre

    @abstractmethod
    def salario(self):
        pass

    @abstractmethod
    def tipo(self):
        pass


class EmpleadoFijo(Empleado):
    def __init__(self, nombre, sueldo_base):
        super().__init__(nombre)
        self.sueldo_base = sueldo_base

    def salario(self):
        return self.sueldo_base

    def tipo(self):
        return "fijo"


class EmpleadoPorHoras(Empleado):
    def __init__(self, nombre, horas, precio_hora):
        super().__init__(nombre)
        self.horas = horas
        self.precio_hora = precio_hora

    def salario(self):
        if self.horas <= 160:
            horas_normales = self.horas
            horas_extra = 0
        else:
            horas_normales = 160
            horas_extra = self.horas - 160
        return horas_normales * self.precio_hora + horas_extra * self.precio_hora * 1.5

    def tipo(self):
        return "por horas"


class EmpleadoComercial(Empleado):
    def __init__(self, nombre, sueldo_base, ventas):
        super().__init__(nombre)
        self.sueldo_base = sueldo_base
        self.ventas = ventas

    def salario(self):
        return self.sueldo_base + self.ventas * 0.05

    def tipo(self):
        return "comercial"


n = int(input())
empleados = []

for _ in range(n):
    partes = input().split()
    tipo = partes[0]
    nombre = partes[1]
    if tipo == "F":
        sueldo_base = float(partes[2])
        empleados.append(EmpleadoFijo(nombre, sueldo_base))
    elif tipo == "H":
        horas = int(partes[2])
        precio_hora = float(partes[3])
        empleados.append(EmpleadoPorHoras(nombre, horas, precio_hora))
    else:
        sueldo_base = float(partes[2])
        ventas = float(partes[3])
        empleados.append(EmpleadoComercial(nombre, sueldo_base, ventas))

total = 0.0
mayor = empleados[0]
salario_mayor = mayor.salario()

for actual in empleados:
    salario = actual.salario()
    print(f"{actual.nombre} ({actual.tipo()}): {salario:.2f} €")
    total += salario

    if salario > salario_mayor:
        mayor = actual
        salario_mayor = salario

print(f"Total: {total:.2f} €")
print(f"Mayor salario: {mayor.nombre}")
