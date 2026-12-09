/*
OBJETIVO: new int[5]; rellenar 10,20,30,40,50; imprimir; delete[]; nullptr.

SOLUCIÓN: new[] + bucle + delete[] + nullptr.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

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
    int cantidad = 5;
    int* arr = new int[cantidad];
    int posicion = 0;
    while (posicion < cantidad)
    {
        arr[posicion] = (posicion + 1) * 10;
        cout << arr[posicion] << endl;
        posicion = posicion + 1;
    }
    delete[] arr;
    arr = nullptr;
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
                cout << "new int[5]; 10..50; delete[]; nullptr." << endl;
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
