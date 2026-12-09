/*
U06 — Puntero a struct (->).

OBJETIVO:
  - struct agrupa campos; un puntero apunta al struct.
  - puntero->campo es lo mismo que (*puntero).campo.
  - Puente a POO: luego las clases usaran this y metodos.

TEORIA EN CLASE:
  Un struct es UNA caja con varios compartimentos (campos).
  El puntero apunta al struct entero, no a un campo suelto.
  (*puntero).nombre lee el campo; puntero->nombre es azucar.
  En heap: new Alumno + delete; misma disciplina que new int.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
#include <string>
using namespace std;

// Agrupa datos relacionados. En POO esto se parece a una clase sin metodos.
struct Alumno
{
    string nombre;
    int nota;
};

void ImprimirMenu()
{
    cout << "Opciones del menu" << endl;
    cout << endl;
    cout << "[1] - Stack: & y ->" << endl;
    cout << "[2] - Heap: new Alumno" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploStack()
{
    cout << "Stack: & y ->" << endl;
    cout << endl;

    // alumno en la PILA: la caja completa (nombre + nota) vive aqui.
    Alumno alumno;
    alumno.nombre = "Oscar"; // acceso directo: caja.campo
    alumno.nota = 8;

    // puntero guarda la direccion de ESA caja struct.
    Alumno* puntero = &alumno;

    // Forma larga: desreferencia (*) y luego el campo (.).
    // Los parentesis importan: *puntero.nombre seria otra cosa.
    cout << "(*puntero).nombre = " << (*puntero).nombre << endl;

    // Forma corta: -> hace exactamente lo mismo que (*puntero).campo.
    // En clase: "flecha = estoy hablando del struct apuntado".
    cout << "puntero->nombre   = " << puntero->nombre << endl;
    cout << "puntero->nota     = " << puntero->nota << endl;
    // No hay delete: no hubo new. La pila se limpia al salir.
}

void EjemploHeap()
{
    cout << "Heap: new Alumno" << endl;
    cout << endl;

    // new Alumno: el struct vive en el HEAP hasta que hagas delete.
    // Util cuando el objeto debe sobrevivir a la funcion (idea de POO).
    Alumno* puntero = new Alumno;
    puntero->nombre = "Ada";
    puntero->nota = 9;
    cout << puntero->nombre << " saco " << puntero->nota << endl;

    // Misma regla que U02: new <-> delete <-> nullptr.
    delete puntero;
    puntero = nullptr;
    // Puente a UT5: en una clase, this es un puntero al objeto actual.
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
                EjemploStack();
                break;
            case 2:
                EjemploHeap();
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
