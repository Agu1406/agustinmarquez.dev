/*
U02 — new y delete (un dato en el heap).

OBJETIVO:
  - tipo* puntero = new tipo; pide memoria al heap.
  - delete puntero; la marca libre. Luego puntero = nullptr.
  - Olvidar delete = fuga. delete dos veces = error (PDF).

TEORIA EN CLASE:
  PILA: variables locales; el compilador las borra al salir del {}.
  HEAP: memoria que TU pides con new y TU liberas con delete.
  Si no haces delete, el bloque queda ocupado (fuga) hasta que
  el programa termina. Por eso new y delete van emparejados.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

void ImprimirMenu()
{
    cout << "=== U02 new / delete ===" << endl;
    cout << "1. new double y delete" << endl;
    cout << "2. Pila vs heap (idea)" << endl;
    cout << "0. Salir" << endl;
}

void DemoNew()
{
    cout << "¡DEMO — new / delete!\n" << endl;

    // enPila: caja en la PILA. Al acabar DemoNew, desaparece sola.
    double enPila = 1.5;
    // punteroPila solo apunta a esa caja de pila (no hay new aqui).
    double* punteroPila = &enPila;

    // new double: pide UNA celda de tipo double en el HEAP.
    // Devuelve la direccion de esa celda. TU eres responsable de liberarla.
    double* punteroHeap = new double;
    // Copiamos el valor de la pila al heap (dos cajas distintas).
    *punteroHeap = *punteroPila;

    // Segundo bloque en el heap, independiente del anterior.
    double* punteroOtro = new double;
    *punteroOtro = 123.45;

    cout << *punteroPila << endl;
    cout << *punteroHeap << endl;
    cout << *punteroOtro << endl;

    // delete: "esta celda del heap ya no la uso; el sistema puede reutilizarla".
    // Empareja con new (sin corchetes). No borra la variable puntero: solo el bloque.
    delete punteroHeap;
    delete punteroOtro;

    // Buena practica: tras delete, anula el papel para no usarlo por error.
    punteroHeap = nullptr;
    punteroOtro = nullptr;
    // enPila no necesita delete: no salio de new.
}

void DemoIdea()
{
    cout << "¡DEMO — Pila vs heap!\n" << endl;
    // Solo texto: la idea para el examen / la pizarra.
    cout << "Pila:  double enPila = 1.5; se borra sola al salir de la funcion." << endl;
    cout << "Heap:  new double; TU haces delete. Si no, la memoria se pierde." << endl;
    cout << "Regla: cada new (escalar) -> un delete. Luego puntero = nullptr." << endl;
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
                DemoNew();
                break;
            case 2:
                DemoIdea();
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
