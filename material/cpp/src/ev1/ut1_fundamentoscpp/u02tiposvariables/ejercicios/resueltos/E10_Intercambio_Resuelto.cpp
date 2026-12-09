#include <iostream>
using namespace std;

/*
OBJETIVO: Intercambiar dos variables usando una temporal.
SOLUCION: ver codigo.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

int main() {
    int valorA = 10;
    int valorB = 25;
    int temp = valorA;
    valorA = valorB;
    valorB = temp;
    cout << "a = " << valorA << endl;
    cout << "b = " << valorB << endl;
    return 0;
}
