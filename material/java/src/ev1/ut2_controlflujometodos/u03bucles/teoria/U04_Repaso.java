package ev1.ut2_controlflujometodos.u03bucles.teoria;

import java.util.Scanner;

/**
 * Repaso de bucles con menu {@code do-while}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_Repaso {

    public static void demoWhile() {
        int numero;

        numero = 0;
        while (numero <= 5) {
            System.out.println("while: " + numero);
            numero++;
        }
    }

    public static void demoDoWhileMenu() {
        int opcion;

        do {
            System.out.println("\nMini menu\n[1] - Hola\n[0] - Salir");
            System.out.print("Opcion: ");
            opcion = 0;
            System.out.println("Simulamos salir en la primera vuelta");
        } while (opcion != 0);
    }

    public static void demoForTabla() {
        int tabla;
        int multiplicador;

        tabla = 3;
        for (multiplicador = 1; multiplicador <= 5; multiplicador++) {
            System.out.println(tabla + " x " + multiplicador + " = " + (tabla * multiplicador));
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - While 0..5\n"
                    + "[2] - Do-while menu minimo\n"
                    + "[3] - For tabla\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoWhile();
                break;
            case 2:
                demoDoWhileMenu();
                break;
            case 3:
                demoForTabla();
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
