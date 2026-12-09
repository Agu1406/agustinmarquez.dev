/*
VectorOfDoubles — el "vector" casero del PDF POO.

OBJETIVO:
  - capacity, numElems, double* elems (new[]).
  - push_back, pop_back, operator[], size, empty.
  - reallocate: cuando esta lleno, capacidad * 2 y copiar.
  - ~VectorOfDoubles hace delete[].
  - NO copies el objeto (v2 = v1): el PDF avisa de copia superficial.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
using namespace std;

class VectorOfDoubles
{
private:
    static constexpr size_t DEFAULT_CAPACITY = 5;
    size_t capacity;
    size_t numElems;
    double* elems;

    void reallocate()
    {
        capacity = capacity * 2;
        double* nuevos = new double[capacity];
        for (size_t indice = 0; indice < numElems; indice++)
        {
            nuevos[indice] = elems[indice];
        }
        delete[] elems;
        elems = nuevos;
    }

public:
    VectorOfDoubles() : capacity(DEFAULT_CAPACITY), numElems(0), elems(new double[capacity]) {}

    ~VectorOfDoubles()
    {
        delete[] elems;
        numElems = 0;
        elems = nullptr;
    }

    size_t size() const { return numElems; }
    bool empty() const { return numElems == 0; }

    double operator[](int indice) const { return elems[indice]; }
    double& operator[](int indice) { return elems[indice]; }

    void push_back(double codigoError)
    {
        if (numElems == capacity)
        {
            reallocate();
        }
        elems[numElems] = codigoError;
        numElems++;
    }

    void pop_back()
    {
        if (numElems > 0)
        {
            numElems--;
        }
    }
};

void ImprimirMenu()
{
    cout << "VectorOfDoubles" << endl;
    cout << endl;
    cout << "[1] - push_back y size" << endl;
    cout << "[2] - Crecer mas alla de 5 (reallocate)" << endl;
    cout << "[3] - pop_back y []" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploPush()
{
    cout << "push_back!\n" << endl;
    VectorOfDoubles valorV;
    valorV.push_back(1.5);
    valorV.push_back(2.5);
    cout << "size = " << valorV.size() << endl;
    cout << "v[0] = " << valorV[0] << endl;
}

void EjemploCrece()
{
    cout << "reallocate!\n" << endl;
    VectorOfDoubles valorV;
    for (int indice = 0; indice < 6; indice++)
    {
        valorV.push_back(indice);
    }
    cout << "6 push_back (capacidad inicial 5). size = " << valorV.size() << endl;
    cout << "v[5] = " << valorV[5] << endl;
}

void EjemploPop()
{
    cout << "pop_back!\n" << endl;
    VectorOfDoubles valorV;
    valorV.push_back(10);
    valorV.push_back(20);
    valorV.pop_back();
    cout << "size = " << valorV.size() << " (quedo el 10)" << endl;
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
                EjemploPush();
                break;
            case 2:
                EjemploCrece();
                break;
            case 3:
                EjemploPop();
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
