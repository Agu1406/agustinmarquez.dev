package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide una frase por teclado y, con Matcher.find, muestra todos los numeros que
 * contiene (uno o mas digitos seguidos) y cuantos son.
 *
 * SOLUCIÓN:El patron \d+ localiza bloques de digitos. Cada llamada a find avanza hasta la
 * siguiente coincidencia y group devuelve el texto encontrado; un contador cuenta las
 * coincidencias.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E15_RegexBuscarNumeros_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("\\d+");
        Matcher buscador;
        String frase;
        int contador = 0;

        System.out.print("Frase: ");
        frase = teclado.nextLine();
        buscador = patron.matcher(frase);

        while (buscador.find()) {
            System.out.println("Numero encontrado: " + buscador.group());
            contador++;
        }
        System.out.println("Total de numeros: " + contador);
    }
}
