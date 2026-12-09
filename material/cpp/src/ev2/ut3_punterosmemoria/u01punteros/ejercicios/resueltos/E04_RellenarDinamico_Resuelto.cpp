/*
OBJETIVO: leer n; new int[n]; rellenar desde cin; imprimir; delete[]; nullptr.

SOLUCIÓN: pedir cantidad, reservar, bucle de lectura e impresión, liberar.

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
    int cantidad = 0;
    cout << "Cuantos enteros? -> ";
    cin >> cantidad;
    if (cantidad <= 0)
    {
        cout << "Cantidad no valida." << endl;
        return;
    }
    int* arr = new int[cantidad];
    int posicion = 0;
    while (posicion < cantidad)
    {
        cout << "Valor " << (posicion + 1) << " -> ";
        cin >> arr[posicion];
        posicion = posicion + 1;
    }
    cout << "Contenido:" << endl;
    posicion = 0;
    while (posicion < cantidad)
    {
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
                cout << "n desde cin; new int[n]; rellenar; imprimir; delete[]." << endl;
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
