package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide un codigo postal por teclado y comprueba con Pattern y Matcher que son
 * exactamente cinco digitos. Muestra si es valido o no.
 *
 * SOLUCIÓN:El patron \d{5} se compila una vez y matches comprueba que toda la cadena lo cumple.
 * Con 28013 es valido; con 2801 o 28O13 no.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_RegexCodigoPostal_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("\\d{5}");
        Matcher comprobador;
        String codigoPostal;

        System.out.print("Codigo postal: ");
        codigoPostal = teclado.nextLine();
        comprobador = patron.matcher(codigoPostal);

        if (comprobador.matches()) {
            System.out.println("Codigo postal valido");
        } else {
            System.out.println("Codigo postal no valido");
        }
    }
}
