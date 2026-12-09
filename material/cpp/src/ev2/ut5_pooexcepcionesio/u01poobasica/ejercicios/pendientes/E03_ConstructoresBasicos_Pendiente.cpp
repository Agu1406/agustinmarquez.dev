/*
OBJETIVO: Clase Libro con constructor (titulo, autor); crea un objeto y muestralo.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
#include <string>
using namespace std;

class Libro
{
private:
    // TODO: atributo privado titulo (string)
    // TODO: atributo privado autor (string)
public:
    // TODO: constructor Libro(string t, string a) que asigne titulo y autor
    // TODO: getters GetTitulo y GetAutor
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
    // TODO: crea un Libro con constructor ("El principito", "Antoine de Saint-Exupery")
    // TODO: muestra titulo y autor con los getters y cout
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
                cout << "Clase Libro con constructor (titulo, autor); crea un objeto y muestralo." << endl;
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
