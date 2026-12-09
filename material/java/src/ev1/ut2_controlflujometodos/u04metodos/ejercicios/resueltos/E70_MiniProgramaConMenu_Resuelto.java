package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea un programa con menu (1 Sumar, 2 Area de circulo, 3 Par o impar, 0 Salir) que se
 * repita hasta elegir 0. Usa los metodos void mostrarMenu, int leerEntero, int sumar, double
 * calcularAreaCirculo y String parOImpar. main solo coordina.
 *
 * SOLUCIÓN: Un do-while repite el menu hasta que la opcion sea 0 y un switch llama al metodo
 * adecuado. La logica esta en los metodos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E70_MiniProgramaConMenu_Resuelto {
    public static void mostrarMenu() {
        System.out.println("\n1. Sumar");
        System.out.println("[2] - Area de circulo");
        System.out.println("[3] - Par o impar");
        System.out.println("[0] - Salir");
    }

    public static int leerEntero(Scanner teclado, String mensaje) {
        System.out.print(mensaje);
        return teclado.nextInt();
    }

    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static double calcularAreaCirculo(double radio) {
        return Math.PI * radio * radio;
    }

    public static String parOImpar(int numero) {
        return numero % 2 == 0 ? "par" : "impar";
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int opcion;
        int primero;
        int segundo;
        do {
            mostrarMenu();
            opcion = leerEntero(teclado, "Opcion: ");
            switch (opcion) {
                case 1:
                    primero = leerEntero(teclado, "Primer numero: ");
                    segundo = leerEntero(teclado, "Segundo numero: ");
                    System.out.println("Suma: " + sumar(primero, segundo));
                    break;
                case 2:
                    primero = leerEntero(teclado, "Radio entero: ");
                    System.out.println("Area: " + calcularAreaCirculo(primero));
                    break;
                case 3:
                    primero = leerEntero(teclado, "Numero: ");
                    System.out.println("El numero es " + parOImpar(primero));
                    break;
                case 0:
                    System.out.println("Adios");
                    break;
                default:
                    System.out.println("Opcion no valida");
            }
        } while (opcion != 0);
    }
}
