package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide un texto por teclado y cuenta cuantas vocales (a, e, i, o, u, en mayuscula o
 * minuscula) tiene usando una clase de caracteres y find.
 *
 * SOLUCIÓN:La clase [aeiouAEIOU] coincide con una vocal cada vez. El bucle while con find suma
 * una unidad por coincidencia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E16_RegexContarVocales_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("[aeiouAEIOU]");
        Matcher buscador;
        String texto;
        int vocales = 0;

        System.out.print("Texto: ");
        texto = teclado.nextLine();
        buscador = patron.matcher(texto);

        while (buscador.find()) {
            vocales++;
        }
        System.out.println("Vocales: " + vocales);
    }
}
