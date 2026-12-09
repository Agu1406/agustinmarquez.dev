/*
OBJETIVO: reservar UN int con new y UN array de 3 con new[].
Liberar cada uno con el delete correcto y poner nullptr.

SOLUCIÓN: delete para escalar; delete[] para array.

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
    int* uno = new int;
    *uno = 1;
    cout << "uno = " << *uno << endl;

    int cantidad = 3;
    int* varios = new int[cantidad];
    int posicion = 0;
    while (posicion < cantidad)
    {
        varios[posicion] = posicion + 1;
        cout << "varios[" << posicion << "] = " << varios[posicion] << endl;
        posicion = posicion + 1;
    }

    delete uno;
    uno = nullptr;
    delete[] varios;
    varios = nullptr;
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
                cout << "new -> delete; new[] -> delete[]; luego nullptr." << endl;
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
