/*
E04 — catch especifico de invalid_argument.

stoi("doce") lanza invalid_argument. Captura solo ese tipo (no exception).

RESUELTO.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
#include <stdexcept>
using namespace std;

void ImprimirMenu()
{
    cout << "E04 Catch invalid_argument" << endl;
    cout << endl;
    cout << "[1] - Ejercicio" << endl;
    cout << "[0] - Salir" << endl;
}

void EjecutarEjercicio()
{
    string texto = "doce";

    try
    {
        int numero = stoi(texto);
        cout << numero << endl;
    }
    catch (const invalid_argument&)
    {
        cout << "Formato invalido: no es un entero." << endl;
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
