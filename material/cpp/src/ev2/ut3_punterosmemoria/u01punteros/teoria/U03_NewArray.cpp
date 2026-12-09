/*
U03 — Array dinamico new[] / delete[].

OBJETIVO:
  - En pila, int tabla[N] exige N CONSTANTE (conocido al compilar).
  - int cantidad; cin >> cantidad; int tabla[cantidad]; NO compila en este curso.
  - Solucion: int* tabla = new int[cantidad]; luego delete[] tabla;

TEORIA EN CLASE (el "aja" junior):
  Aqui el heap SI se nota: el usuario elige cuantos huecos AL EJECUTAR.
  La pila no te deja ese tamano variable con la sintaxis de array clasica.
  (El otro motivo del heap —dato que vive fuera de la funcion— esta en U02.)

Errores tipicos (comentario de aula, no se ejecutan):
  1. Olvidar delete[]: fuga.
  2. Usar delete (sin []) tras new[]: incorrecto.
  3. delete[] dos veces el mismo bloque: comportamiento indefinido.
  4. Usar tabla[i] despues de delete[]: peligro (dangling).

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
    cout << "[1] - Por que hace falta (tamano no constante)" << endl;
    cout << "[2] - new int[cantidad] que SI funciona" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploPorQueHaceFalta()
{
    cout << "Por que hace falta (tamano no constante)" << endl;
    cout << endl;

    int cantidad = 0;
    cout << "Cuantos enteros quieres? -> ";
    cin >> cantidad;

    // ESTO es lo que el alumno intenta primero:
    //   int tabla[cantidad];
    // En C++ estandar de aula el tamano del array en pila debe ser CONSTANTE
    // (un numero literal o const conocido en compilacion). "cantidad" viene
    // del teclado: el compilador no sabe cuanto vale → ERROR.
    //
    // No descomentamos esa linea: el fichero no compilarian.
    cout << "Quisiste: int tabla[" << cantidad << "];" << endl;
    cout << "Eso NO compila aqui: el tamano debe ser constante." << endl;
    cout << "Solucion (opcion 2 del menu): int* tabla = new int[cantidad];" << endl;
}

void EjemploNewArrayQueFunciona()
{
    cout << "new int[cantidad] que SI funciona" << endl;
    cout << endl;

    int cantidad = 0;
    cout << "Cuantos enteros? -> ";
    cin >> cantidad;
    if (cantidad <= 0)
    {
        cout << "Cantidad no valida." << endl;
        return;
    }

    // Pedimos "cantidad" celdas en el HEAP. El tamano se decide AL EJECUTAR.
    // tabla apunta a la primera celda; tu guardas "cantidad" aparte
    // (el array no recuerda solo cuantas hay).
    int* tabla = new int[cantidad];

    int posicion = 0;
    while (posicion < cantidad)
    {
        tabla[posicion] = (posicion + 1) * 10;
        cout << "tabla[" << posicion << "] = " << tabla[posicion] << endl;
        posicion = posicion + 1;
    }

    // new[] se libera con delete[] (con corchetes). Luego anula el puntero.
    delete[] tabla;
    tabla = nullptr;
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
                EjemploPorQueHaceFalta();
                break;
            case 2:
                EjemploNewArrayQueFunciona();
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
