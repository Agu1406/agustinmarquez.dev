/*
U01 — Punteros: & y *.

OBJETIVO:
  - int* puntero guarda una DIRECCION, no el int.
  - &valor obtiene la direccion de valor.
  - *puntero lee o escribe el dato apuntado.
  - nullptr (o 0) = no apunta a nada valido.

TEORIA EN CLASE:
  Variable normal = caja con el dato.
  Puntero = papel con la DIRECCION de esa caja.
  Sin direcciones no puedes compartir ni modificar
  la misma caja desde otra funcion (idea de U04).

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

void ImprimirMenu()
{
    cout << "=== U01 Punteros ===" << endl;
    cout << "1. & y *" << endl;
    cout << "2. Dos punteros, misma variable" << endl;
    cout << "3. Comparar dos punteros (misma direccion)" << endl;
    cout << "0. Salir" << endl;
}

void DemoAmpersand()
{
    cout << "¡DEMO — & y *!\n" << endl;

    // valor vive en la PILA: una caja con el int 5.
    // Al salir de esta funcion, esa caja desaparece sola.
    int valor = 5;

    // int* NO guarda el 5. Guarda una DIRECCION (o ninguna).
    // nullptr = "este papel no apunta a ninguna caja valida".
    int* puntero = nullptr;

    // &valor = "dame la direccion de la caja valor".
    // Ahora el papel (puntero) sabe donde esta el 5.
    puntero = &valor;

    // *puntero = "abre la caja apuntada y LEE lo que hay".
    // Es lo mismo que leer valor, porque apunta a esa caja.
    cout << "*puntero = " << *puntero << endl;

    // *puntero = 10 escribe EN LA CAJA. No crea otra variable.
    // Por eso valor tambien pasa a 10: es la MISMA caja.
    *puntero = 10;
    cout << "valor = " << valor << " (cambio por el puntero)" << endl;
}

void DemoCompartir()
{
    cout << "¡DEMO — Compartir!\n" << endl;

    // Una sola caja (numero) en la pila.
    int numero = 5;

    // Dos papeles. Al principio uno no apunta a nada.
    int* punteroUno = nullptr;
    // punteroDos apunta a la caja numero.
    int* punteroDos = &numero;

    // Copiar un puntero copia la DIRECCION, no el int.
    // Ahora los dos papeles dicen la misma calle.
    punteroUno = punteroDos;

    // Escribir con uno afecta a la caja unica: numero pasa a 8.
    // Si hubieras copiado el int (sin punteros), serian dos cajas.
    *punteroUno = 8;
    cout << "numero = " << numero << " (ambos punteros apuntan a numero)" << endl;
}

void DemoComparar()
{
    cout << "¡DEMO — comparar direcciones!\n" << endl;

    // == y != entre punteros comparan DIRECCIONES, no el contenido.
    // Preguntan: "¿apuntan a la misma caja?", no "¿valen lo mismo?".
    int valor = 1;
    int* punteroUno = &valor;
    int* punteroDos = &valor; // misma direccion que punteroUno

    int otro = 2;
    int* punteroTres = &otro; // otra caja, otra direccion

    if (punteroUno == punteroDos)
    {
        // Mismo sitio en memoria, aunque uses dos variables puntero.
        cout << "punteroUno == punteroDos: misma direccion." << endl;
    }
    if (punteroUno != punteroTres)
    {
        // valor y otro son cajas distintas: direcciones distintas.
        cout << "punteroUno != punteroTres: direcciones distintas." << endl;
    }
    if (punteroUno != nullptr)
    {
        // Antes de usar *, comprueba que el papel no este vacio.
        cout << "punteroUno no es nullptr." << endl;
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
        cout << endl;
        switch (opcion)
        {
            case 1:
                DemoAmpersand();
                break;
            case 2:
                DemoCompartir();
                break;
            case 3:
                DemoComparar();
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
