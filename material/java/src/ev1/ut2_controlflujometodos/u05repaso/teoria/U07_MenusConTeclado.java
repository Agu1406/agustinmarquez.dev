package ev1.ut2_controlflujometodos.u05repaso.teoria;

import java.util.Scanner;

/**
 * Teoria: menus interactivos con {@code do-while}, {@code switch} y {@code Scanner teclado}.
 *
 * Objetivo: construir un menu que se repite hasta que el usuario elige salir.
 *
 * Patron tipico de examen y practica:
 * 1. Declarar {@code Scanner teclado} y las variables al inicio del {@code main}.
 * 2. {@code do-while} con condicion {@code opcion != 0} (o similar).
 * 3. Mostrar opciones, leer {@code opcion} y usar {@code switch} para cada caso.
 * 4. Caso 0: mensaje de salida y fin del bucle.
 *
 * Relacionado con {@link U04_DoWhileConCondicionales} y los ejercicios E10, E22, E25, E26 y E28.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U07_MenusConTeclado {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int opcion;

        do {
            System.out.println("\n¡Opciones del menú!");
            System.out.println();
            System.out.println("[1] - Ver saludo");
            System.out.println("[2] - Ver fecha ficticia");
            System.out.println("[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();

            switch (opcion) {
                case 1:
                    System.out.println("Hola desde el menu de repaso");
                    break;
                case 2:
                    System.out.println("Hoy practicas bucles + condicionales");
                    break;
                case 0:
                    System.out.println("Hasta luego");
                    break;
                default:
                    System.out.println("Opcion no valida");
            }
        } while (opcion != 0);
    }
}
