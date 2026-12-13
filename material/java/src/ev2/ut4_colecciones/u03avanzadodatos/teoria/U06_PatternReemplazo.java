package ev2.ut4_colecciones.u03avanzadodatos.teoria;

/**
 * {@code replaceAll} para normalizar espacios.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_PatternReemplazo {

    public static void main(String[] args) {
        String sucio;
        String limpio;

        sucio = "uno   dos    tres";
        limpio = sucio.replaceAll("\\s+", " ");
        System.out.println("[" + limpio + "]");
    }
}
