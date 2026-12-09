/*
U05 — Errores de memoria (ejemplos seguros).

OBJETIVO:
  - Fuga: new sin delete (aqui se muestra y luego se corrige).
  - Tras delete: puntero = nullptr; no uses *puntero.
  - No hagas delete dos veces del mismo bloque.
  - No se provocan crashes a proposito: todo se explica con cout.

TEORIA EN CLASE:
  Fuga = olvidaste el delete del alquiler de U02 (un dato) o U03 (new[]).
  Dangling: el papel sigue con una direccion ya liberada; * es peligroso.
  Doble delete: liberar dos veces el mismo bloque = comportamiento indefinido.
  Habito: delete / delete[] -> nullptr; y solo UN dueno libera.

No se ejecuta doble delete (comportamiento indefinido). Resumen de aula:
  1. delete puntero; delete puntero;  -> comportamiento indefinido.
  2. Tras el primer delete, pon puntero = nullptr.
  3. Si dos punteros apuntan al mismo new, solo UNO hace delete.
  4. new[] se libera con delete[], no con delete.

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
    cout << "[1] - Fuga y correccion" << endl;
    cout << "[2] - nullptr tras delete" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploFugaYCorreccion()
{
    cout << "Fuga y correccion" << endl;
    cout << endl;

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

void EjemploNullptrTrasDelete()
{
    cout << "nullptr tras delete" << endl;
    cout << endl;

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
                EjemploFugaYCorreccion();
                break;
            case 2:
                EjemploNullptrTrasDelete();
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
