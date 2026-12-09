/*
OBJETIVO: Buscar el 8 en {2,8,5,8,1}; indicar si existe. Menu do-while: mantener la solucion y ejecutarla desde menu interactivo.
SOLUCION: ver codigo.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/



#include <iostream>
#include <string>
#include <vector>
#include <map>
#include <set>
#include <fstream>
#include <sstream>
#include <regex>
#include <stdexcept>
#include <limits>
using namespace std;



void ImprimirMenu();

void MostrarObjetivo();

void EjecutarEjercicio();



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
        Console.WriteLine("Buscar el 8 en {2,8,5,8,1}; indicar si existe.");
    }

void EjecutarEjercicio()
    {
        vector<int> nums = { 2, 8, 5, 8, 1 };
        int buscado = 8;
        bool encontrado = false;
        for (int cantidad : nums)
        {
            if (cantidad == buscado) encontrado = true;
        }
        cout << "Contiene " << buscado << ": " << encontrado << endl;
    }



int main()
    {
        int opcion;

        do
        {
            ImprimirMenu();
            cout << "Introduce una opcion -> ";
            cin >> opcion;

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

            if (opcion != 0)
            {
                cout << endl;
                cout << "Pulsa ENTER para continuar..." << endl;
                cin.ignore(numeric_limits<streamsize>::max(), '\n');
                cin.get();
                // clear omitido
            }
        } while (opcion != 0);
        return 0;
}
