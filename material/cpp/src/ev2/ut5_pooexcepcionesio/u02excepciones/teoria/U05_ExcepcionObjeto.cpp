/*
U05 — Excepcion como objeto (PDF POO + Intro).

OBJETIVO:
  - class Error { what(); }; throw Error("...");
  - catch (Error& e) por referencia (no copiar).
  - vector.at(i) lanza out_of_range (PDF Intro).

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
#include <vector>
#include <stdexcept>
using namespace std;

class Error
{
    string mensaje;
public:
    Error(const string& cantidadM) : mensaje(cantidadM) {}
    const string& what() const { return mensaje; }
};

void ImprimirMenu()
{
    cout << "U05 Excepcion objeto" << endl;
    cout << endl;
    cout << "[1] - throw Error" << endl;
    cout << "[2] - vector.at fuera de rango" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploError()
{
    cout << "Error!\n" << endl;
    try
    {
        throw Error("Empty vector exception");
    }
    catch (Error& codigoError)
    {
        cout << codigoError.what() << endl;
    }
}

void EjemploAt()
{
    cout << "at()!\n" << endl;
    try
    {
        vector<int> valorV(5);
        cout << valorV.at(10) << endl;
    }
    catch (const exception& codigoError)
    {
        cout << codigoError.what() << endl;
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
                EjemploError();
                break;
            case 2:
                EjemploAt();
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
