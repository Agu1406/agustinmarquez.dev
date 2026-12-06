"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: clase Producto, lista de productos, ventas/reposiciones hasta FIN.
SOLUCION: vender solo resta si hay stock; al listar se usa formato con dos
  decimales y el valor total se acumula con valor().
"""


class Producto:
    def __init__(self, codigo, precio, stock):
        self.codigo = codigo
        self.precio = precio
        self.stock = stock

    def vender(self, unidades):
        if unidades <= self.stock:
            self.stock -= unidades
            return True
        return False

    def reponer(self, unidades):
        self.stock += unidades

    def valor(self):
        return self.stock * self.precio


def buscar(productos, codigo):
    for producto in productos:
        if producto.codigo == codigo:
            return producto
    return None


n = int(input("Introduce el numero de productos => "))
productos = []

for _ in range(n):
    codigo = input("Introduce el codigo => ")
    precio = float(input("Introduce el precio => "))
    stock = int(input("Introduce el stock => "))
    productos.append(Producto(codigo, precio, stock))

while True:
    op = input("Introduce una operacion (V/R/FIN) => ")
    if op == "FIN":
        break

    codigo = input("Introduce el codigo => ")
    unidades = int(input("Introduce las unidades => "))
    producto = buscar(productos, codigo)

    if producto is None:
        print(f"No existe el producto {codigo}")
    elif op == "V":
        if not producto.vender(unidades):
            print(f"Stock insuficiente de {codigo} (quedan {producto.stock})")
    elif op == "R":
        producto.reponer(unidades)

total = 0.0
for producto in productos:
    valor_producto = producto.valor()
    print(f"{producto.codigo}: {producto.stock} unidades · {valor_producto:.2f} €")
    total += valor_producto

print(f"Valor total: {total:.2f} €")
