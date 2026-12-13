package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide una frase por teclado y busca la palabra java sin distinguir mayusculas. Para
 * cada coincidencia muestra el texto encontrado y las posiciones de inicio y fin con start y
 * end.
 *
 * SOLUCIÓN:Pattern.CASE_INSENSITIVE ignora mayusculas. \bjava\b exige palabra completa. start
 * da la posicion del primer caracter y end la posicion justo despues del ultimo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_RegexPosicionesPalabra_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("\\bjava\\b", Pattern.CASE_INSENSITIVE);
        Matcher buscador;
        String frase;

        System.out.print("Frase: ");
        frase = teclado.nextLine();
        buscador = patron.matcher(frase);

        while (buscador.find()) {
            System.out.println(buscador.group() + " desde " + buscador.start() + " hasta " + buscador.end());
        }
    }
}
