/*
OBJETIVO: Pide n por consola y muestra su tabla del 1 al 10.
SOLUCION: ver codigo.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
using namespace std;

int main() {
    cout << "Tabla: ";
    int cantidad;
    cin >> cantidad;
    for (int indice = 1; indice <= 10; indice++)
    {
        cout << cantidad << " x " << indice << " = " << (cantidad * indice) << endl;
    }
    return 0;
}
