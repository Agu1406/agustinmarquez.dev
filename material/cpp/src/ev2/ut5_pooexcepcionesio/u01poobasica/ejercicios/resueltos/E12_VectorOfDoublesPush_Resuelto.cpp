/*
OBJETIVO: Usar VectorOfDoubles: 3 push_back y imprimir size() == 3.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
using namespace std;

class VectorOfDoubles
{
    size_t cap;
    size_t cantidad;
    double* codigoError;
public:
    VectorOfDoubles() : cap(5), cantidad(0), codigoError(new double[5]) {}
    ~VectorOfDoubles() { delete[] codigoError; }
    size_t size() const { return cantidad; }
    void push_back(double valorV)
    {
        if (cantidad < cap)
        {
            codigoError[cantidad] = valorV;
            cantidad++;
        }
    }
};

void ImprimirMenu()
{
    cout << "EJERCICIO" << endl;
    cout << endl;
    cout << "[1] - Ejecutar solucion" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void EjecutarEjercicio()
{
    VectorOfDoubles valorV;
    valorV.push_back(1);
    valorV.push_back(2);
    valorV.push_back(3);
    cout << valorV.size() << endl;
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
                cout << "3 push_back; size 3." << endl;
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
