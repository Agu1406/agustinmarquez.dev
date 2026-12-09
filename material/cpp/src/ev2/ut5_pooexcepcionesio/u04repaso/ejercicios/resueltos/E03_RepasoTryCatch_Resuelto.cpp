/*
OBJETIVO: Repaso: try/catch al parsear texto invalido a int con stoi.
SOLUCION: ver codigo.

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
    cout << "EJERCICIO" << endl;
    cout << endl;
    cout << "[1] - Ejecutar solucion" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void EjecutarEjercicio()
{
    string entrada = "xyz";

    try
    {
        int cantidad = stoi(entrada);
        cout << cantidad << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "No se pudo convertir a entero." << endl;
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
            case 2:
                cout << "Repaso: try/catch al parsear texto invalido a int con stoi." << endl;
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
