/*
OBJETIVO: Repaso: clase Rectangulo con ancho, alto y area calculada.

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev
*/

#include <iostream>
using namespace std;

class Rectangulo
{
private:
    // TODO: atributo privado ancho (double)
    // TODO: atributo privado alto (double)
public:
    // TODO: constructor Rectangulo(double a, double h)
    // TODO: getters GetAncho y GetAlto
    // TODO: metodo Area() que devuelva ancho * alto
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
    // TODO: Rectangulo 6x4; muestra ancho, alto y area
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
                cout << "Repaso: clase Rectangulo con ancho, alto y area calculada." << endl;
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
