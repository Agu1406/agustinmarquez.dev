package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Pide un comando por teclado. Si es sumar muestra 3 + 4, si es restar muestra 3 - 4,
 * si es salir muestra Adios y en otro caso Comando desconocido. Acepta mayusculas y minusculas.
 *
 * SOLUCIÓN: equalsIgnoreCase compara el texto leido con cada comando sin distinguir mayusculas.
 * Un if else if encadenado elige la rama.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E46_MenuConEquals_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String comando;

        System.out.print("Comando (sumar, restar, salir) --> ");
        comando = teclado.nextLine();
        if (comando.equalsIgnoreCase("sumar")) {
            System.out.println("3 + 4 = " + (3 + 4));
        } else if (comando.equalsIgnoreCase("restar")) {
            System.out.println("[3] - 4 = " + (3 - 4));
        } else if (comando.equalsIgnoreCase("salir")) {
            System.out.println("Adios");
        } else {
            System.out.println("Comando desconocido");
        }
    }
}
