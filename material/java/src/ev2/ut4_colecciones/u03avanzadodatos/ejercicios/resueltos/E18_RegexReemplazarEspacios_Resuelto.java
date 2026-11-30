package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Pide una frase por teclado con espacios de mas y muestrala con un unico espacio
 * entre palabras usando replaceAll y una expresion regular.
 *
 * SOLUCIÓN:El patron \s+ coincide con uno o mas espacios en blanco seguidos y replaceAll los
 * sustituye por un solo espacio. trim quita los sobrantes de los extremos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E18_RegexReemplazarEspacios_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String frase;
        String limpia;

        System.out.print("Frase: ");
        frase = teclado.nextLine();
        limpia = frase.trim().replaceAll("\\s+", " ");

        System.out.println("Original: [" + frase + "]");
        System.out.println("Limpia: [" + limpia + "]");
    }
}
