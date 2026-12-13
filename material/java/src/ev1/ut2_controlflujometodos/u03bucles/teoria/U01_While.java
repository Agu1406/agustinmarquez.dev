package ev1.ut2_controlflujometodos.u03bucles.teoria;

import java.util.Scanner;

/**
 * Teoria: bucle {@code while} en Java.
 *
 * Objetivo: repetir un bloque mientras se cumpla una condicion.
 * Tres bloques: contador 0..5, tabla con teclado y while con switch de continuar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_While {

    public static void main(String[] args) {
        Scanner teclado;
        int numero;
        int tabla;
        int multiplicador;
        boolean continuar;
        int opcionMenu;

        System.out.println("\nBloque 1: numero de 0 a 5");
        numero = 0;
        while (numero <= 5) {
            System.out.println(numero);
            numero++;
        }

        teclado = new Scanner(System.in);
        System.out.print("\nBloque 2: tabla del numero que indiques: ");
        tabla = teclado.nextInt();
        multiplicador = 1;
        while (multiplicador <= 10) {
            System.out.println(tabla + " x " + multiplicador + " = " + (tabla * multiplicador));
            multiplicador++;
        }

        System.out.println("\nBloque 3: while con switch para seguir o salir");
        continuar = true;
        while (continuar) {
            System.out.println("¡Opciones del menu!\n[1] - Seguir\n[2] - Salir");
            System.out.print("Opcion: ");
            opcionMenu = teclado.nextInt();
            switch (opcionMenu) {
            case 1:
                System.out.println("Seguimos una vuelta mas");
                break;
            case 2:
                System.out.println("Salimos del bucle");
                continuar = false;
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        }
    }
}
