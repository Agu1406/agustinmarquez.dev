/*
U02 — catch especifico (excepciones nativas de C++).

Puedes encadenar varios catch. Se ejecuta el PRIMERO cuyo tipo coincide.
Lo mas concreto va antes; exception (base) al final.

Jerarquia basica de <stdexcept>:
  exception
    logic_error
      invalid_argument   <- stoi("doce")
      out_of_range       <- stoi("999...999") o vector.at(i)
      domain_error       <- hay que lanzarla (ej. raiz de negativo)
    runtime_error
      overflow_error     <- hay que lanzarla (el * de int NO lanza)

Division por 0 NO lanza sola: se comprueba y se hace throw runtime_error.
El mensaje se lee con e.what().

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

int Dividir(int valorA, int valorB)
{
    if (valorB == 0)
    {
        throw runtime_error("No se puede dividir entre cero.");
    }
    return valorA / valorB;
}

double RaizNoNegativa(double coordX)
{
    if (coordX < 0)
    {
        throw domain_error("No hay raiz real de un numero negativo.");
    }
    return coordX;
}

int MultiplicarSinDesborde(int valorA, int valorB)
{
    if (valorA != 0 && valorB > 1000000000 / valorA)
    {
        throw overflow_error("El producto no cabe en un int.");
    }
    return valorA * valorB;
}

void ImprimirMenu()
{
    cout << "U02 catch especifico" << endl;
    cout << endl;
    cout << "[1] - invalid_argument (stoi texto raro)" << endl;
    cout << "[2] - out_of_range (stoi numero enorme)" << endl;
    cout << "[3] - out_of_range (vector.at)" << endl;
    cout << "[4] - runtime_error (division entre cero)" << endl;
    cout << "[5] - domain_error (raiz negativa)" << endl;
    cout << "[6] - overflow_error (producto enorme)" << endl;
    cout << "[7] - Varios catch en cadena" << endl;
    cout << "[8] - Sin errores" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploInvalidArgument()
{
    cout << "invalid_argument!\n" << endl;

    try
    {
        int valor = stoi("doce");
        cout << "Valor: " << valor << endl;
    }
    catch (const invalid_argument& codigoError)
    {
        cout << "invalid_argument: el texto no es un entero. " << codigoError.what() << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "Otro error: " << codigoError.what() << endl;
    }
}

void EjemploOutOfRangeStoi()
{
    cout << "out_of_range con stoi!\n" << endl;

    try
    {
        int valor = stoi("99999999999999999999");
        cout << "Valor: " << valor << endl;
    }
    catch (const invalid_argument& codigoError)
    {
        cout << "invalid_argument: " << codigoError.what() << endl;
    }
    catch (const out_of_range& codigoError)
    {
        cout << "out_of_range: el numero no cabe en un int. " << codigoError.what() << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "Otro error: " << codigoError.what() << endl;
    }
}

void EjemploOutOfRangeAt()
{
    cout << "out_of_range con vector.at!\n" << endl;

    try
    {
        vector<int> valores = { 10, 20, 30 };
        cout << valores.at(5) << endl;
    }
    catch (const out_of_range& codigoError)
    {
        cout << "out_of_range: el indice no existe. " << codigoError.what() << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "Otro error: " << codigoError.what() << endl;
    }
}

void EjemploRuntimeError()
{
    cout << "runtime_error (division entre cero)!\n" << endl;

    try
    {
        cout << "Resultado: " << Dividir(12, 0) << endl;
    }
    catch (const runtime_error& codigoError)
    {
        cout << "runtime_error: " << codigoError.what() << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "Otro error: " << codigoError.what() << endl;
    }
}

void EjemploDomainError()
{
    cout << "domain_error!\n" << endl;

    try
    {
        cout << "Raiz: " << RaizNoNegativa(-9) << endl;
    }
    catch (const domain_error& codigoError)
    {
        cout << "domain_error: " << codigoError.what() << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "Otro error: " << codigoError.what() << endl;
    }
}

void EjemploOverflowError()
{
    cout << "overflow_error!\n" << endl;

    try
    {
        cout << "Producto: " << MultiplicarSinDesborde(1000000, 1000000) << endl;
    }
    catch (const overflow_error& codigoError)
    {
        cout << "overflow_error: " << codigoError.what() << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "Otro error: " << codigoError.what() << endl;
    }
}

void EjemploVariosCatch()
{
    cout << "varios catch: el primero que coincida gana!\n" << endl;
    cout << "Orden: invalid_argument, out_of_range, domain_error," << endl;
    cout << "       overflow_error, runtime_error, exception.\n" << endl;

    try
    {
        vector<int> valores = { 1, 2 };
        cout << valores.at(9) << endl;
    }
    catch (const invalid_argument& codigoError)
    {
        cout << "catch invalid_argument: " << codigoError.what() << endl;
    }
    catch (const out_of_range& codigoError)
    {
        cout << "catch out_of_range: " << codigoError.what() << endl;
    }
    catch (const domain_error& codigoError)
    {
        cout << "catch domain_error: " << codigoError.what() << endl;
    }
    catch (const overflow_error& codigoError)
    {
        cout << "catch overflow_error: " << codigoError.what() << endl;
    }
    catch (const runtime_error& codigoError)
    {
        cout << "catch runtime_error: " << codigoError.what() << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "catch exception: " << codigoError.what() << endl;
    }
}

void EjemploSinErrores()
{
    cout << "Sin errores!\n" << endl;

    try
    {
        int coordX = stoi("8");
        cout << "stoi ok: " << coordX << endl;
        cout << "Division: " << Dividir(coordX, 2) << endl;
        cout << "Raiz (dominio ok): " << RaizNoNegativa(9) << endl;
        cout << "Producto: " << MultiplicarSinDesborde(6, 7) << endl;
    }
    catch (const exception& codigoError)
    {
        cout << "Error: " << codigoError.what() << endl;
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
                EjemploInvalidArgument();
                break;
            case 2:
                EjemploOutOfRangeStoi();
                break;
            case 3:
                EjemploOutOfRangeAt();
                break;
            case 4:
                EjemploRuntimeError();
                break;
            case 5:
                EjemploDomainError();
                break;
            case 6:
                EjemploOverflowError();
                break;
            case 7:
                EjemploVariosCatch();
                break;
            case 8:
                EjemploSinErrores();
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
