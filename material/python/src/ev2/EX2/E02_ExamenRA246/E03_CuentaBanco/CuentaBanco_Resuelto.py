"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: clase Cuenta (_titular, _saldo privados, ingresar, retirar, __str__)
  y aplicar operaciones I/R hasta FIN.
SOLUCION: cantidad <= 0 -> no valida; ingreso siempre; retirada solo
  si hay saldo; al FIN se imprime la cuenta.
"""


class Cuenta:
    def __init__(self, titular):
        self._titular = titular
        self._saldo = 0.0

    def ingresar(self, cantidad):
        self._saldo += cantidad

    def retirar(self, cantidad):
        if cantidad > self._saldo:
            return False
        self._saldo -= cantidad
        return True

    def __str__(self):
        return f"{self._titular}: {self._saldo:.2f} €"


titular = input()
cuenta = Cuenta(titular)

while True:
    partes = input().split()
    operacion = partes[0]
    if operacion == "FIN":
        break

    cantidad = float(partes[1])
    if cantidad <= 0:
        print("Cantidad no válida")
    elif operacion == "I":
        cuenta.ingresar(cantidad)
        print(f"Ingreso: {cantidad:.2f} €")
    elif operacion == "R":
        if cuenta.retirar(cantidad):
            print(f"Retirada: {cantidad:.2f} €")
        else:
            print(f"Saldo insuficiente: quedan {cuenta._saldo:.2f} €")

print(cuenta)
