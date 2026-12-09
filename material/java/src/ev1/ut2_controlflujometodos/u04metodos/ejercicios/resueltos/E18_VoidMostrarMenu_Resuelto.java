package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void mostrarMenu, que imprima tres opciones (1 Saludar, 2 Despedirse, 3
 * Ayuda), y el metodo void mostrarOpcion, que reciba la opcion e imprima Has elegido la opcion X.
 * En main muestra el menu y lee la opcion.
 *
 * SOLUCIÓN: mostrarMenu no recibe nada porque el texto es fijo; mostrarOpcion recibe el dato que
 * cambia en cada llamada.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E18_VoidMostrarMenu_Resuelto {
    public static void mostrarMenu() {
        System.out.println("[1] - Saludar");
        System.out.println("[2] - Despedirse");
        System.out.println("[3] - Ayuda");
    }

    public static void mostrarOpcion(int opcion) {
        System.out.println("Has elegido la opcion " + opcion);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int opcion;
        mostrarMenu();
        System.out.print("Opcion: ");
        opcion = teclado.nextInt();
        mostrarOpcion(opcion);
    }
}
