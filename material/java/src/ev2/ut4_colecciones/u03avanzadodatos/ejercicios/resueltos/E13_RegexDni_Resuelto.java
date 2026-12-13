package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide un DNI por teclado y comprueba su formato: ocho digitos seguidos de una letra
 * (mayuscula o minuscula). Indica si el formato es correcto. No hace falta calcular la letra.
 *
 * SOLUCIÓN:El patron \d{8}[A-Za-z] define ocho digitos y una letra. Solo se valida el formato;
 * el calculo de la letra de control seria otro ejercicio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_RegexDni_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("\\d{8}[A-Za-z]");
        Matcher comprobador;
        String dni;

        System.out.print("DNI: ");
        dni = teclado.nextLine();
        comprobador = patron.matcher(dni);

        System.out.println(comprobador.matches() ? "Formato correcto" : "Formato incorrecto");
    }
}
