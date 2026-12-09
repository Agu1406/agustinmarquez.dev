/*
OBJETIVO: Sumar dos matrices 2x2 e imprimir el resultado. Menu do-while: mantener la solucion y ejecutarla desde menu interactivo.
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
        cout << "Sumar dos matrices 2x2 e imprimir el resultado." << endl;
    }

void EjecutarEjercicio()
    {
        int[,] valorA = { { 1, 2 }, { 3, 4 } };
        int[,] valorB = { { 5, 6 }, { 7, 8 } };
        int[,] suma = vector<vector<int>>(2, vector<int>(2));
        for (int indice = 0; indice < 2; indice++)
        {
            for (int indiceCol = 0; indiceCol < 2; indiceCol++)
            {
                suma[indice, indiceCol] = valorA[indice, indiceCol] + valorB[indice, indiceCol];
            }
        }
        for (int indice = 0; indice < 2; indice++)
        {
            for (int indiceCol = 0; indiceCol < 2; indiceCol++)
            {
                cout << "suma[" << indice << "," << indiceCol << "] = " << suma[indice, indiceCol] << endl;
            }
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
