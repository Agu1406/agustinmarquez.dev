package ev2.EX2.E01_ExamenRA246.E04_SociosGimnasio;

/**
 * Socio abstracto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public abstract class Socio {
    protected String nombre;
    protected int meses;

    public Socio(String nombre, int meses) {
        this.nombre = nombre;
        this.meses = meses;
    }

    public abstract double importe();

    public abstract String modalidad();

    public String getNombre() {
        return nombre;
    }

    public int getMeses() {
        return meses;
    }
}
