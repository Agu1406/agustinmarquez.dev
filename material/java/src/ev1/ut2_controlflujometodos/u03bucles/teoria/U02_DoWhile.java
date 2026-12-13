package ev1.ut2_controlflujometodos.u03bucles.teoria;

import java.util.Scanner;

/**
 * Teoria: bucle {@code do-while} en Java.
 *
 * Objetivo: comparar {@code while} y {@code do-while} con {@code continuar} en false
 * y un menu do-while tipico de examen.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_DoWhile {

    public static void main(String[] args) {
        Scanner teclado;
        boolean continuar;
        int opcion;

        System.out.println("\nComparacion: while vs do-while con continuar = false al inicio");
        continuar = false;
        System.out.println("--- while ---");
        while (continuar) {
            System.out.println("El while no entra");
        }
        System.out.println("--- do-while ---");
        do {
            System.out.println("El do-while se ejecuta al menos una vez");
            continuar = true;
        } while (!continuar);

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n[1] - Saludo\n[2] - Creditos\n[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                System.out.println("Hola desde do-while");
                break;
            case 2:
                System.out.println("Material de Agustin Marquez");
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
