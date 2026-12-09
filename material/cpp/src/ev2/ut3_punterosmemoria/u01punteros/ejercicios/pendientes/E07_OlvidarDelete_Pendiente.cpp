/*
OBJETIVO: el codigo de abajo deja una fuga. Corrigelo: delete + nullptr.
(No ejecutes un crash: solo anade la liberacion correcta.)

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
    cout << "[1] - Trabajar ejercicio" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void EjecutarEjercicio()
{
    // Patron incorrecto (fuga): falta delete.
    int* puntero = new int;
    *puntero = 42;
    cout << *puntero << endl;
    // TODO: delete puntero; puntero = nullptr;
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
                EjecutarEjercicio();
                break;
            case 2:
                cout << "Tras usar *puntero, haz delete puntero; puntero = nullptr;" << endl;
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
