/*
OBJETIVO: Clase Coche con atributos marca y modelo; crea un objeto y muestra sus datos.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
using namespace std;

class Coche
{
private:
    // TODO: atributo privado marca (string)
    // TODO: atributo privado modelo (string)
public:
    // TODO: setters SetMarca y SetModelo
    // TODO: getters GetMarca y GetModelo
};

void ImprimirMenu()
{
    cout << "EJERCICIO" << endl;
    cout << endl;
    cout << "[1] - Trabajar ejercicio" << endl;
    cout << "[2] - Ver objetivo" << endl;
    cout << "[0] - Salir" << endl;
}

void EjecutarEjercicio()
{
    // TODO: crea un objeto Coche en la pila (sin new)
    // TODO: asigna marca y modelo con los setters
    // TODO: muestra marca y modelo con los getters y cout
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
                cout << "Clase Coche con atributos marca y modelo; crea un objeto y muestra sus datos." << endl;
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
