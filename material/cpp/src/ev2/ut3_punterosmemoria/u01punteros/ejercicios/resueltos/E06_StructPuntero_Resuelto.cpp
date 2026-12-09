/*
OBJETIVO: struct Punto { int coordX; int coordY; }; new Punto; asignar 2 y 5; imprimir con ->; delete.

SOLUCIÓN: new Punto; puntero->coordX / puntero->coordY; delete; nullptr.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

struct Punto
{
    int coordX;
    int coordY;
};

void ImprimirMenu()
{
    cout << "Opciones del menu" << endl;
    cout << endl;
    cout << "[1] - Ejecutar solucion" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void EjecutarEjercicio()
{
    Punto* puntero = new Punto;
    puntero->coordX = 2;
    puntero->coordY = 5;
    cout << "(" << puntero->coordX << ", " << puntero->coordY << ")" << endl;
    delete puntero;
    puntero = nullptr;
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
                EjecutarEjercicio();
                break;
            case 2:
                cout << "new Punto; -> coordX=2 coordY=5; imprimir; delete; nullptr." << endl;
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
