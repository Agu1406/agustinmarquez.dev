/*
OBJETIVO: vector {10, 20, 30}; imprimir at(1); pop_back; imprimir size().

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <vector>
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
    cout << "vector {10, 20, 30}: at(1), pop_back y size()." << endl;
}

void EjecutarEjercicio()
{
    vector<int> nums = {10, 20, 30};
    cout << "at(1) = " << nums.at(1) << endl;
    nums.pop_back();
    cout << "size() tras pop_back = " << nums.size() << endl;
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
