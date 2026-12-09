/*
U02 — new y delete (un dato).

OBJETIVO:
  - Sintaxis: tipo* p = new tipo; delete p; p = nullptr;
  - Uso real: devolver el puntero para usar el dato FUERA de la funcion creadora.
  - Si new/delete son en la MISMA funcion, un double normal basta (solo enseña sintaxis).

TEORIA EN CLASE (junior):
  1) Array de tamano no constante → eso se ve claro en U03 (ahi "duele").
  2) Dato que debe seguir vivo cuando la funcion que lo creo YA SALIO → este U02.
  Variable local: se borra al salir del { }.
  Bloque de new: sigue hasta que haces delete (si guardaste el puntero).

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
    cout << "[1] - Sintaxis (solo mecanica)" << endl;
    cout << "[2] - Uso real (vive fuera de la funcion)" << endl;
    cout << "[0] - Salir" << endl;
}

void EjemploSintaxis()
{
    cout << "Sintaxis (solo mecanica)" << endl;
    cout << endl;

    // HONESTIDAD: aqui new no aporta nada frente a "double numero = 1.5;".
    // Solo aprendes las tres palabras: new, delete, nullptr.
    double* puntero = new double;
    *puntero = 1.5;
    cout << "*puntero = " << *puntero << endl;
    delete puntero;
    puntero = nullptr;
    cout << "Si creas, usas y borras en la MISMA funcion, un double normal basta." << endl;
}

// Crea el dato con new y ENTREGA la llave (el puntero) a quien llama.
int* CrearNota(int valor)
{
    int* puntero = new int;
    *puntero = valor;
    // Al salir, las variables LOCALES de CrearNota se borran.
    // El bloque del new NO: devolvemos la direccion para que otro la use.
    //
    // Si hicieras "int local = valor; return &local;" → MAL:
    // local ya no existe al salir (direccion invalida).
    return puntero;
}

void EjemploUsoReal()
{
    cout << "Uso real (vive fuera de la funcion)" << endl;
    cout << endl;

    // CrearNota termina; nosotros en EjemploUsoReal seguimos con el dato.
    int* nota = CrearNota(14);
    cout << "Tras CrearNota, *nota = " << *nota << endl;

    *nota = 20;
    cout << "Cambio desde fuera: *nota = " << *nota << endl;

    // Quien se quedo la llave es quien debe hacer delete.
    delete nota;
    nota = nullptr;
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
                EjemploSintaxis();
                break;
            case 2:
                EjemploUsoReal();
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
