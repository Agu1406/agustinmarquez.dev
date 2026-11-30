package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Pide usuario y clave por teclado. Si el usuario es admin y la clave es 1234 muestra
 * Acceso concedido; si no, Acceso denegado. Compara siempre con equals.
 *
 * SOLUCIÓN: El texto leido con nextLine es otro objeto distinto de los literales, asi que == no
 * funciona. equals con && comprueba las dos condiciones.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E44_EqualsConScanner_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String usuario;
        String clave;

        System.out.print("Usuario --> ");
        usuario = teclado.nextLine();
        System.out.print("Clave --> ");
        clave = teclado.nextLine();
        if (usuario.equals("admin") && clave.equals("1234")) {
            System.out.println("Acceso concedido");
        } else {
            System.out.println("Acceso denegado");
        }
    }
}
