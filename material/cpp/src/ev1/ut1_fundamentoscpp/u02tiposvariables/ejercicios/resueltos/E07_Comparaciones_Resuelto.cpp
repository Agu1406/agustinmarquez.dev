#include <iostream>
using namespace std;

/*
OBJETIVO: Mostrar resultados bool de varias comparaciones.
SOLUCION: ver codigo.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

int main() {
    int coordX = 8;
    int coordY = 12;
    cout << boolalpha;
    cout << (coordX == coordY) << endl;
    cout << (coordX != coordY) << endl;
    cout << (coordX < coordY) << endl;
    cout << (coordX > coordY) << endl;
    return 0;
}
