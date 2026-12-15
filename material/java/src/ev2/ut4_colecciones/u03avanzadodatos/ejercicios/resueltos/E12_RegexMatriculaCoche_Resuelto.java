package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide una matricula espanola por teclado (cuatro digitos y tres consonantes, por
 * ejemplo 1234BCD). Pasala a mayusculas y validala con Pattern.matches.
 *
 * SOLUCIÓN:toUpperCase deja la entrada en mayusculas. El patron \d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}
 * exige cuatro digitos y tres letras de la clase indicada (sin vocales ni Ñ ni Q).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_RegexMatriculaCoche_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        String patron, matricula;
        teclado = new Scanner(System.in);
        patron = "\\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}";

        System.out.print("Matricula: ");
        matricula = teclado.nextLine().toUpperCase();

        if (Pattern.matches(patron, matricula)) {
            System.out.println(matricula + " es una matricula valida");
        } else {
            System.out.println(matricula + " no es una matricula valida");
        }
    }
}
