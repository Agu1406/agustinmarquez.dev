/*
introduccion — Punteros: para que sirven (& y *).

OBJETIVO:
  - En main tienes un int (pila). Quieres que OTRA funcion lo cambie.
  - Por valor: la funcion recibe COPIA; el original no se entera.
  - Por puntero: pasas la DIRECCION (&nota); con * escribes en esa caja.

TEORIA EN CLASE:
  Variable = la caja con el numero.
  Puntero = el papel con la direccion de esa caja.
  Uso junior tipico: SubirNota(&nota) para que SubirNota toque TU nota.
  (Heap / new: ver U02 y U03. Aqui solo copia vs puntero.)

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
    cout << "[1] - Por valor: la funcion recibe copia (main no cambia)" << endl;
    cout << "[2] - Por puntero: cambia la variable de quien llama" << endl;
    cout << "[0] - Salir" << endl;
}

// Recibe una COPIA. Lo que hagas con "nota" aqui no toca la de quien llamo.
void IntentarSubir(int nota)
{
    nota = nota + 1;
    cout << "Dentro de IntentarSubir, nota (copia) = " << nota << endl;
}

// Recibe la DIRECCION. Con * escribes en la caja original.
void SubirNota(int* puntero)
{
    *puntero = *puntero + 1;
    cout << "Dentro de SubirNota, *puntero = " << *puntero << endl;
}

void EjemploPorValor()
{
    cout << "Por valor (copia)" << endl;
    cout << endl;

    int nota = 7;
    cout << "Antes: nota = " << nota << endl;
    IntentarSubir(nota); // se pasa el 7, no la caja
    cout << "Despues en quien llama: nota = " << nota << endl;
    cout << "(Sigue 7: la funcion solo cambio su copia.)" << endl;
}

void EjemploPorPuntero()
{
    cout << "Por puntero (misma caja)" << endl;
    cout << endl;

    int nota = 7;
    cout << "Antes: nota = " << nota << endl;
    // &nota = direccion de la caja. SubirNota escribe ahi.
    SubirNota(&nota);
    cout << "Despues en quien llama: nota = " << nota << endl;
    cout << "(Ahora es 8: misma caja, no una copia.)" << endl;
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
                EjemploPorValor();
                break;
            case 2:
                EjemploPorPuntero();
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
