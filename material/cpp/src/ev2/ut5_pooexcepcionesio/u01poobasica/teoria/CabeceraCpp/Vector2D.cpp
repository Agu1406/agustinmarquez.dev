/*
CabeceraCpp — Implementacion.

Aqui va el CODIGO de los metodos declarados en Vector2D.h.
En clase junior se compila este unico .cpp (incluye el .h).
En un proyecto real: g++ Main.cpp Vector2D.cpp

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include "Vector2D.h"

Vector2D::Vector2D() : coordX(0), coordY(0) {}

Vector2D::Vector2D(double coordX, double coordY) : coordX(coordX), coordY(coordY) {}

double Vector2D::getX() const
{
    return coordX;
}

double Vector2D::getY() const
{
    return coordY;
}

ostream& operator<<(ostream& os, const Vector2D& valorV)
{
    os << "(" << valorV.coordX << "," << valorV.coordY << ")";
    return os;
}

void ImprimirMenu()
{
    cout << "Cabecera .h y .cpp" << endl;
    cout << endl;
    cout << "[1] - Que va en cada fichero" << endl;
    cout << "[2] - Include guards" << endl;
    cout << "[3] - Usar la clase (implementacion en el .cpp)" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploFicheros()
{
    cout << "Separacion!\n" << endl;
    cout << "Vector2D.h  : class Vector2D { declaraciones };" << endl;
    cout << "Vector2D.cpp: #include \"Vector2D.h\" y el codigo de los metodos." << endl;
    cout << "Compila este Vector2D.cpp (un solo fichero, regla junior)." << endl;
}

void EjemploGuards()
{
    cout << "#ifndef!\n" << endl;
    cout << "#ifndef VECTOR2D_H_" << endl;
    cout << "#define VECTOR2D_H_" << endl;
    cout << "  ... class ..." << endl;
    cout << "#endif" << endl;
    cout << "Si dos .cpp incluyen el mismo .h, el compilador no duplica la clase." << endl;
}

void EjemploUsarClase()
{
    cout << "Objeto creado con el .h + .cpp!\n" << endl;
    Vector2D valorA;
    Vector2D valorB(3, 4);
    cout << "a (ctor vacio) = " << valorA << endl;
    cout << "b (3, 4) = " << valorB << "  getX=" << valorB.getX() << " getY=" << valorB.getY() << endl;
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
                EjemploFicheros();
                break;
            case 2:
                EjemploGuards();
                break;
            case 3:
                EjemploUsarClase();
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
