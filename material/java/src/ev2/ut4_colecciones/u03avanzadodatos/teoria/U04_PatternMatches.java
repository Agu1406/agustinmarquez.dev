package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.regex.Pattern;

/**
 * {@code Pattern.compile} y {@code matches} para codigos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_PatternMatches {

    public static void main(String[] args) {
        Pattern patronCodigo;
        String codigoValido;
        String codigoCorto;

        patronCodigo = Pattern.compile("\\d{5}");
        codigoValido = "28013";
        codigoCorto = "2801";
        System.out.println(codigoValido + " -> " + patronCodigo.matcher(codigoValido).matches());
        System.out.println(codigoCorto + " -> " + patronCodigo.matcher(codigoCorto).matches());
    }
}
