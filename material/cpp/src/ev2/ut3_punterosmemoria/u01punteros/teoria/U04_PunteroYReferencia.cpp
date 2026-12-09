/*
U04 — Paso en C (puntero) vs C++ (referencia).

OBJETIVO:
  - En C no hay int&. Se pasa int* y se llama con &numero.
  - En C++: void cuadrado(int& num); se llama cuadrado(numero);
  - SDL esta en C: sus funciones piden punteros (por eso &rect).

TEORIA EN CLASE:
  Por valor: la funcion recibe COPIA; no cambia el original.
  Por puntero (C): recibes la DIRECCION; con * escribes en el original.
  Por referencia (C++): num es un ALIAS del original; escribes sin *.
  Misma idea pedagogica; distinta sintaxis. SDL / APIs C usan la primera.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://agustinmarquez.dev
*/

#include <iostream>
using namespace std;

// Estilo C: el parametro es un puntero (direccion).
// Dentro DEBES usar * para leer/escribir la caja apuntada.
void CuadradoC(int* num)
{
    // (*num) es el int original del llamador.
    *num = (*num) * (*num);
}

// Estilo C++: int& num es un alias. No es una copia.
// Dentro escribes num = ... y cambias la variable del llamador.
void CuadradoCpp(int& num)
{
    num = num * num;
}

void ImprimirMenu()
{
    cout << "Opciones del menu" << endl;
    cout << endl;
    cout << "[1] - Estilo C (int*)" << endl;
    cout << "[2] - Estilo C++ (int&)" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploC()
{
    cout << "Estilo C (int*)" << endl;
    cout << endl;

    int numero = 13;
    // Al llamar pasas la DIRECCION: &numero.
    // Si pasaras solo numero, CuadradoC recibiria un int, no un int*.
    CuadradoC(&numero);
    // numero ya es 169: la funcion escribio en la misma caja.
    cout << numero << endl;
}

void EjemploCpp()
{
    cout << "Estilo C++ (int&)" << endl;
    cout << endl;

    int numero = 13;
    // Con int& NO pones & al llamar: la referencia se enlaza sola.
    // Por dentro CuadradoCpp trata num como si fuera numero.
    CuadradoCpp(numero);
    cout << numero << endl;
    // Resumen pizarra: C -> (&x, int* p, *p); C++ -> (x, int& r, r).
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
                EjemploC();
                break;
            case 2:
                EjemploCpp();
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
