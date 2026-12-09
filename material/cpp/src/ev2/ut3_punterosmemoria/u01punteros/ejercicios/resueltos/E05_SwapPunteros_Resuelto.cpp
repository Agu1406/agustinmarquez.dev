/*
OBJETIVO: void Intercambiar(int* primero, int* segundo); intercambiar 3 y 7 e imprimir.

SOLUCIÓN: auxiliar = *primero; *primero = *segundo; *segundo = auxiliar;

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

void ImprimirMenu()
{
    cout << "Opciones del menu" << endl;
    cout << endl;
    cout << "[1] - Ejecutar solucion" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void Intercambiar(int* primero, int* segundo)
{
    int auxiliar = *primero;
    *primero = *segundo;
    *segundo = auxiliar;
}

void EjecutarEjercicio()
{
    int primero = 3;
    int segundo = 7;
    cout << "Antes: " << primero << " " << segundo << endl;
    Intercambiar(&primero, &segundo);
    cout << "Despues: " << primero << " " << segundo << endl;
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
                cout << "Intercambiar via int*; 3 y 7 deben quedar 7 y 3." << endl;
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
