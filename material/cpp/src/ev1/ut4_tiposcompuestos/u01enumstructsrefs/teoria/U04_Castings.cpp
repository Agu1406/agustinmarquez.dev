/*
U04 — Conversiones (castings) del PDF.

OBJETIVO:
  - Casting ascendente: se hace solo (short a int, int a double).
  - Casting descendente: puede perder datos. Sintaxis tipo(expr).
  - 5/9 es division entera (0). Usar 5.0/9.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
using namespace std;

void ImprimirMenu()
{
    cout << "U04 Castings" << endl;
    cout << endl;
    cout << "[1] - Ascendente (automatico)" << endl;
    cout << "[2] - Descendente (explicito)" << endl;
    cout << "[3] - Fahrenheit a Celsius" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploAscendente()
{
    cout << "Ascendente!\n" << endl;
    short indice = 3;
    int indiceCol = 2;
    double valorA = 1.5;
    double valorB = valorA + indice * indiceCol;
    cout << "1.5 + 3 * 2 = " << valorB << endl;
}

void EjemploDescendente()
{
    cout << "Descendente!\n" << endl;
    int valorA = 3;
    int valorB = 2;
    cout << "3 / 2 (int) = " << (valorA / valorB) << endl;
    cout << "double(3) / 2 = " << (double(valorA) / valorB) << endl;
}

void EjemploFahrenheit()
{
    cout << "Formula!\n" << endl;
    double valorF = 212;
    cout << "(5/9)*(f-32)   = " << ((5 / 9) * (valorF - 32)) << "  (siempre 0)" << endl;
    cout << "(5.0/9)*(f-32) = " << ((5.0 / 9) * (valorF - 32)) << endl;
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
                EjemploAscendente();
                break;
            case 2:
                EjemploDescendente();
                break;
            case 3:
                EjemploFahrenheit();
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
