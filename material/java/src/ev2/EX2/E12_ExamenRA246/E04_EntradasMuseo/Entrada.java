package ev2.EX2.E12_ExamenRA246.E04_EntradasMuseo;

/**
 * Entrada abstracta del museo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public abstract class Entrada {
    protected String nombre;

    public Entrada(String nombre) {
        this.nombre = nombre;
    }

    public abstract double importe();

    public abstract String tipo();

    public String getNombre() {
        return nombre;
    }
}
