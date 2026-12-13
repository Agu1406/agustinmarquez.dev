package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * {@code find} y grupos de captura.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_PatternFindGrupos {

    public static void main(String[] args) {
        Pattern patronNumero;
        Matcher buscador;
        String texto;
        Pattern patronFecha;
        Matcher fechaMatcher;
        String fecha;

        patronNumero = Pattern.compile("\\d+");
        texto = "Pedido 15: 3 cafes";
        buscador = patronNumero.matcher(texto);
        while (buscador.find()) {
            System.out.println(buscador.group());
        }

        patronFecha = Pattern.compile("(\\d{2})/(\\d{2})/(\\d{4})");
        fecha = "25/12/2026";
        fechaMatcher = patronFecha.matcher(fecha);
        if (fechaMatcher.matches()) {
            System.out.println("Dia=" + fechaMatcher.group(1) + " Mes=" + fechaMatcher.group(2));
        }
    }
}
