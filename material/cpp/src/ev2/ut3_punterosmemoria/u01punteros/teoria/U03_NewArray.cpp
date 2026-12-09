/*
U03 — Array dinamico new[] / delete[] (PDF + UT4 U08).

OBJETIVO:
  - int* arr = new int[n]; n se sabe en ejecucion.
  - delete[] arr; (con corchetes). arr = nullptr.
  - El array NO guarda n: llevas n a mano.

TEORIA EN CLASE:
  int tabla[10] fija el tamano en COMPILACION.
  new int[cantidad] fija el tamano en EJECUCION (examen tipico).
  El puntero apunta a la PRIMERA celda; tu guardas cuantas hay.
  Liberar: delete[] (con []). delete sin [] es incorrecto aqui.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

void ImprimirMenu()
{
    cout << "=== U03 new[] ===" << endl;
    cout << "1. Crear, rellenar, borrar (fijo)" << endl;
    cout << "2. Tamano desde teclado" << endl;
    cout << "3. Errores del PDF (solo texto)" << endl;
    cout << "0. Salir" << endl;
}

void DemoArrayFijo()
{
    cout << "¡DEMO — new int[n] fijo!\n" << endl;

    // cantidad es el tamano; lo decides tu (aqui fijo a 4).
    // El bloque del heap NO guarda este numero por ti.
    int cantidad = 4;

    // new int[cantidad]: pide cantidad celdas seguidas en el heap.
    // arr apunta a la primera; arr[0], arr[1], ... usan aritmetica de indices.
    int* arr = new int[cantidad];

    int posicion = 0;
    while (posicion < cantidad)
    {
        // Escribir y leer como un array normal; detras hay heap + puntero.
        arr[posicion] = posicion;
        cout << arr[posicion] << endl;
        posicion = posicion + 1;
    }

    // delete[] libera TODAS las celdas pedidas con new[].
    // Si usaras delete sin [], comportamiento indefinido.
    delete[] arr;
    arr = nullptr; // el papel ya no apunta al bloque liberado
}

void DemoArrayTeclado()
{
    cout << "¡DEMO — new int[n] con cin!\n" << endl;

    // Caso de examen: el alumno elige N al ejecutar, no al compilar.
    int cantidad = 0;
    cout << "Cuantos enteros? -> ";
    cin >> cantidad;
    if (cantidad <= 0)
    {
        cout << "Cantidad no valida." << endl;
        return;
    }

    // Reservamos exactamente lo pedido. Si cantidad es enorme, puede fallar
    // (en aula asumimos valores razonables).
    int* arr = new int[cantidad];
    int posicion = 0;
    while (posicion < cantidad)
    {
        arr[posicion] = posicion * 10;
        cout << "arr[" << posicion << "] = " << arr[posicion] << endl;
        posicion = posicion + 1;
    }

    // Misma regla: new[] <-> delete[] <-> nullptr.
    delete[] arr;
    arr = nullptr;
}

void DemoErrores()
{
    cout << "¡DEMO — Errores (no se ejecutan)!\n" << endl;
    // Lista del PDF / pizarra: no provocamos crash a proposito.
    cout << "1. Olvidar delete[]: fuga (el bloque sigue ocupado)." << endl;
    cout << "2. delete dos veces el mismo bloque: comportamiento indefinido." << endl;
    cout << "3. f1 = f2 sin delete del primero: pierdes la unica direccion (fuga)." << endl;
    cout << "4. Usar *p despues de delete p: dangling (papel a basura)." << endl;
    cout << "5. new[] con delete (sin corchetes): error; usa delete[]." << endl;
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
                DemoArrayFijo();
                break;
            case 2:
                DemoArrayTeclado();
                break;
            case 3:
                DemoErrores();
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
