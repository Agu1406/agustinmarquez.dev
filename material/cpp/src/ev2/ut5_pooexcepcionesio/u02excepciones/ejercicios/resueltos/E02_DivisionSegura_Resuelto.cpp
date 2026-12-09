/*
E02 — Division segura.

Dividir a/b con try/catch. En C++ la division entre 0 NO lanza sola:
hay que comprobar if (b == 0) y throw runtime_error.

RESUELTO.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <stdexcept>
using namespace std;

int Dividir(int valorA, int valorB)
{
    if (valorB == 0)
    {
        throw runtime_error("No se puede dividir entre cero.");
    }
    return valorA / valorB;
}

void ImprimirMenu()
{
    cout << "E02 Division segura" << endl;
    cout << endl;
    cout << "[1] - Ejercicio" << endl;
    cout << "[0] - Salir" << endl;
}

void EjecutarEjercicio()
{
    int valorA = 10;
    int valorB = 0;

    try
    {
        cout << "Resultado: " << Dividir(valorA, valorB) << endl;
    }
    catch (const runtime_error& codigoError)
    {
        cout << codigoError.what() << endl;
    }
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
