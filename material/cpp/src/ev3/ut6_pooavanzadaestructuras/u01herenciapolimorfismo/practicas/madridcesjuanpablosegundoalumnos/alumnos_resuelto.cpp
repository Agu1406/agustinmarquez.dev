#include <iostream>
#include <vector>
#include <string>
using namespace std;
class Alumno {
public:
  int id; string nombre, apellido; string telefono; string correo; bool hasTel=false, hasCorreo=false;
  double calificacion=0; bool matriculado=true;
  Alumno(int id, string cantidad, string valorA): id(id), nombre(cantidad), apellido(valorA) {}
  void mostrarDatos(){
    cout<<"id = "<<id<<"\nnombre = "<<nombre<<"\napellido = "<<apellido<<"\n";
    cout<<"telefono = "<<(hasTel?telefono:"dato no disponible")<<"\n";
    cout<<"correo = "<<(hasCorreo?correo:"dato no disponible")<<"\n";
    cout<<"calificacion = "<<calificacion<<"\nmatriculado = "<<matriculado<<"\n";
  }
  void desmatricular(){ matriculado=false; }
  void calificar(double cantidad){ calificacion=cantidad; }
};
int main(){ vector<Alumno> alumnos; Alumno valorA(1,"Ada","Lovelace"); valorA.hasCorreo=true; valorA.correo="ada@mail.com"; valorA.calificar(9.5); valorA.mostrarDatos(); return 0; }
