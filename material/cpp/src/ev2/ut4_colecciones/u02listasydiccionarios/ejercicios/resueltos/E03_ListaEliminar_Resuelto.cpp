/*
OBJETIVO: Eliminar "rojo" de un vector de colores e imprimir lo que queda.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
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
    cout << "Eliminar rojo de un vector de colores e imprimir." << endl;
}

void EjecutarEjercicio()
{
    vector<string> colores = { "rojo", "verde", "azul" };
    vector<string> queda;

    for (string valorC : colores)
    {
        if (valorC != "rojo")
        {
            queda.push_back(valorC);
        }
    }

    for (string valorC : queda)
    {
        cout << valorC << endl;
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
