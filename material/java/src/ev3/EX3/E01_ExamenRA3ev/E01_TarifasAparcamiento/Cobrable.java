package ev3.EX3.E01_ExamenRA3ev.E01_TarifasAparcamiento;
import java.util.Locale;
/**
 * Cobrable.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public interface Cobrable {
    String tipo();
    int minutos();
    double importe();
    default String ticket() {
        return String.format(Locale.US, "%s, %d min: %.2f €", tipo(), minutos(), importe());
    }
}
