/*
U05 — Errores de memoria (demos seguras).

OBJETIVO:
  - Fuga: new sin delete (aqui se muestra y luego se corrige).
  - Tras delete: puntero = nullptr; no uses *puntero.
  - No hagas delete dos veces del mismo bloque.
  - No se provocan crashes a proposito: todo se explica con cout.

TEORIA EN CLASE:
  Fuga: pediste heap y perdiste la unica direccion (o no liberaste).
  Dangling: el papel sigue con una direccion ya liberada; * es peligroso.
  Doble delete: liberar dos veces el mismo bloque = comportamiento indefinido.
  Habito: delete -> nullptr; y solo UN dueno hace delete.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

void ImprimirMenu()
{
    cout << "=== U05 errores de memoria ===" << endl;
    cout << "1. Fuga y correccion" << endl;
    cout << "2. nullptr tras delete" << endl;
    cout << "3. Por que no doble delete (texto)" << endl;
    cout << "0. Salir" << endl;
}

void DemoFugaYCorreccion()
{
    cout << "¡DEMO — fuga y correccion!\n" << endl;

    // MAL (solo idea): new sin delete.
    // El bloque queda en el heap y tu ya no tienes forma limpia de liberarlo
    // si ademas pierdes el puntero. Eso es una FUGA.
    cout << "MAL (idea): int* puntero = new int; // sin delete -> fuga." << endl;

    cout << "BIEN:" << endl;
    // Pedimos, usamos, liberamos, anulamos: ciclo completo.
    int* puntero = new int;
    *puntero = 3;
    cout << "Valor en heap: " << *puntero << endl;
    delete puntero;       // el bloque vuelve al sistema
    puntero = nullptr;    // el papel ya no apunta a basura
    cout << "Tras delete y nullptr, el bloque queda liberado." << endl;
}

void DemoNullptrTrasDelete()
{
    cout << "¡DEMO — nullptr tras delete!\n" << endl;

    int* puntero = new int;
    *puntero = 10;
    cout << "Antes de delete: " << *puntero << endl;

    // Tras delete, la direccion antigua NO es segura.
    // Si alguien hace *puntero otra vez = dangling pointer.
    delete puntero;
    puntero = nullptr;

    // Comprobar nullptr evita desreferenciar basura.
    if (puntero == nullptr)
    {
        cout << "puntero es nullptr: no desreferencies." << endl;
    }

    // delete nullptr esta permitido: no hace trabajo util y no debe petar.
    // Por eso anular el puntero tambien protege de un segundo delete accidental.
    cout << "delete nullptr es seguro (no hace nada util, no petan)." << endl;
    delete puntero;
}

void DemoDobleDeleteTexto()
{
    cout << "¡DEMO — doble delete (solo texto)!\n" << endl;
    // No ejecutamos los errores: solo los nombramos para el examen.
    cout << "1. delete puntero; delete puntero;  -> comportamiento indefinido." << endl;
    cout << "2. Tras el primer delete, pon puntero = nullptr." << endl;
    cout << "3. Si dos punteros apuntan al mismo new, solo UNO hace delete." << endl;
    cout << "4. new[] se libera con delete[], no con delete." << endl;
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
                DemoFugaYCorreccion();
                break;
            case 2:
                DemoNullptrTrasDelete();
                break;
            case 3:
                DemoDobleDeleteTexto();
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
