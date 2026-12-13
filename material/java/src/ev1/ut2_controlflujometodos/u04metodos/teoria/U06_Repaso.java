package ev1.ut2_controlflujometodos.u04metodos.teoria;

import java.util.Scanner;

/**
 * Repaso de metodos: void, return, parametros, condicionales y sobrecarga.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_Repaso {

    public static void saludoVoid() {
        System.out.println("Hola desde void");
    }

    public static int sumar(int a, int b) {
        return a + b;
    }

    public static void saludarNombre(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static String calificar(int nota) {
        String resultado;

        if (nota >= 5) {
            resultado = "Aprobado";
        } else {
            resultado = "Suspenso";
        }
        return resultado;
    }

    public static int doble(int valor) {
        return valor * 2;
    }

    public static double doble(double valor) {
        return valor * 2.0;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        String nombre;
        int nota;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Void saludo\n"
                    + "[2] - Return suma\n"
                    + "[3] - Parametro saludar\n"
                    + "[4] - If dentro de metodo calificar\n"
                    + "[5] - Sobrecarga doble int/double\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                saludoVoid();
                break;
            case 2:
                System.out.println("4 + 6 = " + sumar(4, 6));
                break;
            case 3:
                teclado.nextLine();
                System.out.print("Nombre: ");
                nombre = teclado.nextLine();
                saludarNombre(nombre);
                break;
            case 4:
                System.out.print("Nota: ");
                nota = teclado.nextInt();
                System.out.println(calificar(nota));
                break;
            case 5:
                System.out.println("doble(5)=" + doble(5));
                System.out.println("doble(2.5)=" + doble(2.5));
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
