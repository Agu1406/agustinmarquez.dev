/*
OBJETIVO: Ordena numeros de mayor a menor con sort y lambda.
SOLUCION: sort(..., [](a,b){ return a > b; }).

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
using namespace std;

void ImprimirMenu()
{
    cout << "E07 SortDescendente (resuelto)" << endl;
    cout << endl;
    cout << "[1] - Ejecutar solucion" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void MostrarObjetivo()
{
    cout << "Ordena numeros de mayor a menor con sort y lambda." << endl;
}

void EjecutarEjercicio()
{
    vector<int> numeros = {3, 10, 1, 8};
    sort(numeros.begin(), numeros.end(), [](int valorA, int valorB) { return valorA > valorB; });
    for (size_t indice = 0; indice < numeros.size(); indice++)
    {
        if (indice > 0)
        {
            cout << ", ";
        }
        cout << numeros[indice];
    }
    cout << endl;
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
                MostrarObjetivo();
                break;
            case 0:
                cout << "Saliendo..." << endl;
                break;
            default:
                cout << "Opcion no valida. Intenta de nuevo." << endl;
                break;
        }

        cout << endl;
    } while (opcion != 0);

    return 0;
}
