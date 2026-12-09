/*
OBJETIVO: Leer "poema.txt" linea a linea con getline y numerarlas al mostrar.
SOLUCION: ver codigo.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
#include <fstream>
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
    ofstream preparar("poema.txt");
    preparar << "Rosa" << endl;
    preparar << "Blanca" << endl;
    preparar << "Azul" << endl;
    preparar.close();

    ifstream valorF("poema.txt");
    if (!valorF)
    {
        cout << "No se pudo abrir poema.txt" << endl;
        return;
    }

    string linea;
    int numero = 1;
    while (getline(valorF, linea))
    {
        cout << numero << ". " << linea << endl;
        numero++;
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
                cout << "Leer poema.txt linea a linea con getline y numerarlas al mostrar." << endl;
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
