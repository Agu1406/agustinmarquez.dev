/*
U02 — Combinar bucle for con condicionales if.

OBJETIVO:
  - Filtrar numeros dentro de un for (pares, multiplos, rangos).
  - Clasificar cada elemento de una secuencia con if/else if.
  - Contar cuantos elementos cumplen una condicion.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
using namespace std;

void MostrarClasificacion(int nota)
{
    if (nota >= 9)
    {
        cout << "  Nota " << nota << ": Sobresaliente" << endl;
    }
    else if (nota >= 5)
    {
        cout << "  Nota " << nota << ": Aprobado" << endl;
    }
    else
    {
        cout << "  Nota " << nota << ": Suspenso" << endl;
    }
}

int main() {
    cout << "\n¡INICIO DEL PROGRAMA!\n" << endl;

    /*
    PRIMERA PARTE - Imprimir solo pares del 1 al 20.
    */
    cout << "¡DEMO 1: SOLO PARES!\n" << endl;

    cout << "Pares 1-20: ";
    for (int indice = 1; indice <= 20; indice++)
    {
        if (indice % 2 == 0)
        {
            cout << indice << " ";
        }
    }
    cout << "\n" << endl;

    /*
    SEGUNDA PARTE - Clasificar notas simuladas sin arrays.
    */
    cout << "¡DEMO 2: CLASIFICAR NOTAS!\n" << endl;

    int nota1 = 3;
    int nota2 = 5;
    int nota3 = 7;
    int nota4 = 9;
    int nota5 = 10;
    int nota6 = 4;
    int nota7 = 6;

    MostrarClasificacion(nota1);
    MostrarClasificacion(nota2);
    MostrarClasificacion(nota3);
    MostrarClasificacion(nota4);
    MostrarClasificacion(nota5);
    MostrarClasificacion(nota6);
    MostrarClasificacion(nota7);

    /*
    TERCERA PARTE - Contar multiplos de 3 entre 1 y 30.
    */
    cout << "\n¡DEMO 3: CONTAR MULTIPLOS DE 3!\n" << endl;

    int contador = 0;
    for (int cantidad = 1; cantidad <= 30; cantidad++)
    {
        if (cantidad % 3 == 0)
        {
            contador++;
        }
    }
    cout << "Multiplos de 3 entre 1 y 30: " << contador << endl;

    /*
    CUARTA PARTE - Tabla del 7 solo para resultados mayores que 30.
    */
    cout << "\n¡DEMO 4: TABLA DEL 7 FILTRADA!\n" << endl;

    for (int indice = 1; indice <= 10; indice++)
    {
        int producto = 7 * indice;
        if (producto > 30)
        {
            cout << "  7 x " << indice << " = " << producto << endl;
        }
    }

    cout << "\n¡FIN DEL PROGRAMA!\n" << endl;
    return 0;
}
