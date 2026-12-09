#include <iostream>
#include <cmath>
using namespace std;

/*
U03 — Operadores aritmeticos.

OBJETIVO:
  - Operar con + - * / %
  - Conocer pow de <cmath> para potencias (en C++ no existe **).
  - Distinguir division entera (int/int) de division decimal (double).
  - Guardar el resultado en una variable o usarlo solo al imprimir.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

int main() {
    cout << "\n¡INICIO DEL PROGRAMA!\n" << endl;

    int valorA = 10;
    int valorB = 3;

    int resultadoS = valorA + valorB;
    int resultadoR = valorA - valorB;
    int resultadoM = valorA * valorB;
    int resultadoDr = valorA % valorB;                         // resto
    int resultadoDe = valorA / valorB;                         // division entera (int): 10/3 = 3
    double resultadoDc = static_cast<double>(valorA) / valorB; // division con decimales
    double resultadoPo = pow(valorA, valorB);                  // potencia

    cout << "¡IMPRIMIENDO OPERACIONES ARITMETICAS!\n" << endl;
    cout << "Suma: " << valorA << " + " << valorB << " = " << resultadoS << endl;
    cout << "Resta: " << valorA << " - " << valorB << " = " << resultadoR << endl;
    cout << "Multiplicacion: " << valorA << " x " << valorB << " = " << resultadoM << endl;
    cout << "Division entera (int): " << valorA << " / " << valorB << " = " << resultadoDe << endl;
    cout << "Division decimal: " << valorA << " / " << valorB << " = " << resultadoDc << endl;
    cout << "Modulo (resto): " << valorA << " % " << valorB << " = " << resultadoDr << endl;
    cout << "Potencia pow(" << valorA << ", " << valorB << ") = " << resultadoPo << endl;

    /*
    Dos escenarios habituales:
      1) Guardar el resultado para usarlo despues.
      2) Calcular solo al mostrar (sin variable intermedia).
    */
    cout << "\n¡GUARDAR vs IMPRIMIR DIRECTO!\n" << endl;
    int resultado = valorA + valorB;
    cout << "La suma de " << valorA << " y " << valorB << " da " << resultado << endl;
    cout << "La resta de " << valorA << " y " << valorB << " da " << (valorA - valorB) << endl;

    /*
    CUIDADO: int / int trunca. Si quieres decimales, convierte al menos un operando.
    */
    cout << "\n¡CUIDADO CON LA DIVISION ENTERA!\n" << endl;
    cout << "Sin cast: 10 / 3 = " << (10 / 3) << endl;
    cout << "Con 3.0: 10 / 3.0 = " << (10 / 3.0) << endl;
    cout << "Con static_cast<double>: " << (static_cast<double>(10) / 3) << endl;

    cout << "\n¡FIN DEL PROGRAMA!\n" << endl;
    return 0;
}
