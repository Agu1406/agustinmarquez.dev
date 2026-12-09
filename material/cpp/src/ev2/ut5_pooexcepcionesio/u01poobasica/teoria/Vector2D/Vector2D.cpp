/*
Vector2D (PDF POO). NO es std::vector.

OBJETIVO:
  - Clase con x, y (matematica 2D, videojuegos).
  - getX, getY, normalize, operator+, operator* (escalar y producto).
  - Instancias EN LA PILA: Vector2D a(1, 1); sin new.
  - operator<< para imprimir (x,y).

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <cmath>
using namespace std;

class Vector2D
{
private:
    double coordX;
    double coordY;

public:
    Vector2D() : coordX(0), coordY(0) {}
    Vector2D(double coordX, double coordY) : coordX(coordX), coordY(coordY) {}

    double getX() const { return coordX; }
    double getY() const { return coordY; }

    void normalize()
    {
        double mag = sqrt(coordX * coordX + coordY * coordY);
        if (mag > 0.0)
        {
            coordX = coordX / mag;
            coordY = coordY / mag;
        }
    }

    Vector2D operator+(const Vector2D& valorV) const
    {
        return Vector2D(coordX + valorV.coordX, coordY + valorV.coordY);
    }

    Vector2D operator*(double valorD) const
    {
        return Vector2D(coordX * valorD, coordY * valorD);
    }

    double operator*(const Vector2D& valorV) const
    {
        return coordX * valorV.coordX + coordY * valorV.coordY;
    }

    friend ostream& operator<<(ostream& os, const Vector2D& valorV);
};

ostream& operator<<(ostream& os, const Vector2D& valorV)
{
    os << "(" << valorV.coordX << "," << valorV.coordY << ")";
    return os;
}

void ImprimirMenu()
{
    cout << "Vector2D" << endl;
    cout << endl;
    cout << "[1] - Suma y escalar" << endl;
    cout << "[2] - Producto escalar y normalize" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploSuma()
{
    cout << "Suma!\n" << endl;
    Vector2D valorA(1, 1);
    Vector2D valorB(2, 2);
    valorA = valorA * 2;
    Vector2D valorC = valorA + valorB;
    cout << "a = " << valorA << endl;
    cout << "c = a + b = " << valorC << endl;
}

void EjemploProducto()
{
    cout << "Producto y normalize!\n" << endl;
    Vector2D valorA(2, 2);
    Vector2D valorB(2, 2);
    cout << "a * b = " << (valorA * valorB) << endl;
    Vector2D valorC = valorA + valorB;
    valorC.normalize();
    cout << "normalize(a+b) = " << valorC << endl;
}

int main()
{
    int opcion;
    do
    {
        ImprimirMenu();
        cout << "Introduce una opcion -> ";
        cin >> opcion;
        cout << endl;
        switch (opcion)
        {
            case 1:
                EjemploSuma();
                break;
            case 2:
                EjemploProducto();
                break;
            case 0:
                cout << "Saliendo..." << endl;
                break;
            default:
                cout << "Opcion no valida." << endl;
                break;
        }
        cout << endl;
    } while (opcion != 0);
    return 0;
}
