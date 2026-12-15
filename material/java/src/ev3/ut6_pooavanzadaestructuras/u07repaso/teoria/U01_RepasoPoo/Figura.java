package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria.U01_RepasoPoo;

/**
 * Figura abstracta con nombre y area.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public abstract class Figura implements Descriptible {
    protected final String nombre;

    Figura(String nombre) {
        this.nombre = nombre;
    }

    abstract double area();

    @Override
    public String describir() {
        return nombre + " con area " + String.format("%.2f", area());
    }
}
