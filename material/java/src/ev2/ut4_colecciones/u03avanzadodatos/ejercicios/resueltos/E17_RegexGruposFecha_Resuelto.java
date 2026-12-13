package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Pide una fecha con formato dd/MM/aaaa y usa grupos de captura para mostrar por
 * separado el dia, el mes y el anio. Si el formato no es correcto, avisa.
 *
 * SOLUCIÓN:Cada pareja de parentesis del patron crea un grupo. Tras comprobar matches,
 * group(1), group(2) y group(3) devuelven dia, mes y anio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E17_RegexGruposFecha_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("(\\d{2})/(\\d{2})/(\\d{4})");
        Matcher comprobador;
        String fecha;

        System.out.print("Fecha (dd/MM/aaaa): ");
        fecha = teclado.nextLine();
        comprobador = patron.matcher(fecha);

        if (comprobador.matches()) {
            System.out.println("Dia: " + comprobador.group(1));
            System.out.println("Mes: " + comprobador.group(2));
            System.out.println("Anio: " + comprobador.group(3));
        } else {
            System.out.println("Formato de fecha incorrecto");
        }
    }
}
