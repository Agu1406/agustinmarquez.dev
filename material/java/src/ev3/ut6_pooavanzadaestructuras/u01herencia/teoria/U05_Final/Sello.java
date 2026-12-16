package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U05_Final;

/**
 * Clase {@code final}: nadie puede hacer {@code extends Sello}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public final class Sello {

    private String texto;

    public Sello(String texto) {
        this.texto = texto;
    }

    public String getTexto() {
        return texto;
    }
}
