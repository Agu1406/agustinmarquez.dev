/*
OBJETIVO: Backup simple: leer "datos.txt" y guardar copia en "datos.txt.bak".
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
    ofstream preparar("datos.txt");
    preparar << "Informacion importante" << endl;
    preparar.close();

    ifstream origen("datos.txt");
    if (!origen)
    {
        cout << "No se pudo abrir datos.txt" << endl;
        return;
    }

    ofstream backup("datos.txt.bak");
    string linea;
    while (getline(origen, linea))
    {
        backup << linea << endl;
    }
    cout << "Backup creado: datos.txt.bak" << endl;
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
                cout << "Backup simple: leer datos.txt y guardar copia en datos.txt.bak." << endl;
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
