package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide un email por teclado y valida una version sencilla: letras, numeros, puntos o
 * guiones bajos, una arroba, un dominio y una extension de al menos dos letras. Muestra el
 * resultado.
 *
 * SOLUCIÓN:El patron [\w.]+@\w+(\.\w+)+ acepta caracteres de palabra y puntos antes de la
 * arroba, y uno o mas bloques .dominio despues. Es una validacion basica, no cubre todos los
 * emails posibles.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_RegexEmailSimple_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("[\\w.]+@\\w+(\\.\\w+)+");
        String email;
        boolean valido;

        System.out.print("Email: ");
        email = teclado.nextLine();
        valido = patron.matcher(email).matches();

        if (valido) {
            System.out.println("Email con formato valido");
        } else {
            System.out.println("Email con formato no valido");
        }
    }
}
