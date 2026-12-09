#include <iostream>
#include <vector>
#include <memory>
#include <string>
using namespace std;
class Trabajador { public: string nombre,apellido,dni; double sueldo;
  Trabajador(string cantidad,string valorA,string valorD,double valorS):nombre(cantidad),apellido(valorA),dni(valorD),sueldo(valorS){}
  virtual ~Trabajador()=default; virtual double calcularSalarioMensual()=0;
  virtual void mostrarDatos(){ cout<<"nombre = "<<nombre<<"\ndni = "<<dni<<"\nsalario mensual = "<<calcularSalarioMensual()<<"\n"; } };
class Asalariado: public Trabajador { public: int pagas; double cuota;
  Asalariado(string cantidad,string valorA,string valorD,double valorS,int puntero,double valorC):Trabajador(cantidad,valorA,valorD,valorS),pagas(puntero),cuota(valorC){}
  double calcularSalarioMensual() override { return (sueldo*0.79)/pagas; }
  void mostrarDatos() override { cout<<"Tipo = Asalariado\n"; Trabajador::mostrarDatos(); } };
class Autonomo: public Trabajador { public: double cuota;
  Autonomo(string cantidad,string valorA,string valorD,double valorS,double valorC):Trabajador(cantidad,valorA,valorD,valorS),cuota(valorC){}
  double calcularSalarioMensual() override { return (sueldo-12*cuota)/12; }
  void mostrarDatos() override { cout<<"Tipo = Autonomo\n"; Trabajador::mostrarDatos(); } };
class Jefe: public Trabajador { public: int acciones; double beneficio;
  Jefe(string cantidad,string valorA,string valorD,double valorS,int ac,double valorB):Trabajador(cantidad,valorA,valorD,valorS),acciones(ac),beneficio(valorB){}
  double calcularSalarioMensual() override { return sueldo/12; }
  void mostrarDatos() override { cout<<"Tipo = Jefe\n"; Trabajador::mostrarDatos(); } };
int main(){ vector<unique_ptr<Trabajador>> lista;
  lista.push_back(make_unique<Asalariado>("Ana","G","1A",24000,14,100));
  lista.push_back(make_unique<Autonomo>("Luis","P","2B",30000,200));
  lista.push_back(make_unique<Jefe>("Eva","R","3C",60000,10,1000));
  for(auto& temporal: lista) temporal->mostrarDatos(); return 0; }
