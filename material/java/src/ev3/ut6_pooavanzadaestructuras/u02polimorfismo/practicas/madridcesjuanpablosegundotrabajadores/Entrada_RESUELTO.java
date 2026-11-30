package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.practicas.madridcesjuanpablosegundotrabajadores;

import java.util.Scanner;

public class Entrada_RESUELTO {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Empresa_RESUELTO empresa = new Empresa_RESUELTO();
        int opcion = 0;
        do {
            System.out.println("1. Registrar asalariado");
            System.out.println("2. Registrar autonomo");
            System.out.println("3. Registrar jefe");
            System.out.println("4. Listar todos");
            System.out.println("5. Listar asalariados");
            System.out.println("6. Listar autonomos");
            System.out.println("7. Mostrar por DNI");
            System.out.println("8. Despedir trabajador");
            System.out.println("9. Salir");
            System.out.println("Introduce la opcion");
            opcion = Integer.parseInt(teclado.nextLine());
            switch (opcion) {
                case 1: {
                    System.out.println("Nombre");
                    String nombre = teclado.nextLine();
                    System.out.println("Apellido");
                    String apellido = teclado.nextLine();
                    System.out.println("DNI");
                    String dni = teclado.nextLine();
                    System.out.println("Sueldo");
                    double sueldo = Double.parseDouble(teclado.nextLine());
                    System.out.println("Numero de pagas");
                    int pagas = Integer.parseInt(teclado.nextLine());
                    System.out.println("Cuota SS");
                    double cuota = Double.parseDouble(teclado.nextLine());
                    empresa.registrarTrabajador(new Asalariado_RESUELTO(nombre, apellido, dni, sueldo, pagas, true, cuota));
                    break;
                }
                case 2: {
                    System.out.println("Nombre");
                    String nombre = teclado.nextLine();
                    System.out.println("Apellido");
                    String apellido = teclado.nextLine();
                    System.out.println("DNI");
                    String dni = teclado.nextLine();
                    System.out.println("Sueldo");
                    double sueldo = Double.parseDouble(teclado.nextLine());
                    System.out.println("Cuota SS");
                    double cuota = Double.parseDouble(teclado.nextLine());
                    empresa.registrarTrabajador(new Autonomo_RESUELTO(nombre, apellido, dni, sueldo, true, cuota));
                    break;
                }
                case 3: {
                    System.out.println("Nombre");
                    String nombre = teclado.nextLine();
                    System.out.println("Apellido");
                    String apellido = teclado.nextLine();
                    System.out.println("DNI");
                    String dni = teclado.nextLine();
                    System.out.println("Sueldo");
                    double sueldo = Double.parseDouble(teclado.nextLine());
                    System.out.println("Acciones");
                    int acciones = Integer.parseInt(teclado.nextLine());
                    System.out.println("Beneficio");
                    double beneficio = Double.parseDouble(teclado.nextLine());
                    empresa.registrarTrabajador(new Jefe_RESUELTO(nombre, apellido, dni, sueldo, acciones, beneficio));
                    break;
                }
                case 4: empresa.listarTodos(); break;
                case 5: empresa.listarAsalariados(); break;
                case 6: empresa.listarAutonomos(); break;
                case 7:
                    System.out.println("DNI");
                    empresa.mostrarPorDni(teclado.nextLine());
                    break;
                case 8: {
                    System.out.println("DNI del jefe");
                    String dniJefe = teclado.nextLine();
                    System.out.println("DNI del trabajador a despedir");
                    String dniTrabajador = teclado.nextLine();
                    empresa.despedirTrabajador(dniJefe, dniTrabajador);
                    break;
                }
                case 9: System.out.println("Saliendo"); break;
                default: System.out.println("Opcion no valida");
            }
        } while (opcion != 9);    }
}
