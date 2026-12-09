/*
OBJETIVO: Actualizar la edad de Luis a 26 en un map.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
#include <map>
using namespace std;

void ImprimirMenu()
{
    cout << "EJERCICIO" << endl;
    cout << endl;
    cout << "[1] - Ejecutar solucion" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void MostrarObjetivo()
{
    cout << "Actualizar la edad de Luis a 26 en un map." << endl;
}

void EjecutarEjercicio()
{
    map<string, int> edades;
    edades["Ana"] = 22;
    edades["Luis"] = 24;
    edades["Luis"] = 26;
    cout << "Luis: " << edades["Luis"] << endl;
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
                cout << "Opcion no valida." << endl;
                break;
        }

        cout << endl;
    } while (opcion != 0);
    return 0;
}
