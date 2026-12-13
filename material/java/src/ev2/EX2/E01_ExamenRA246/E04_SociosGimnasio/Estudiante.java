package ev2.EX2.E01_ExamenRA246.E04_SociosGimnasio;

/**
 * Estudiante.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio
 *      GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Estudiante extends Socio {
    public Estudiante(String nombre, int meses) {
        super(nombre, meses);
    }

    public double importe() {
        double total;

        if (meses <= 10) {
            total = meses * 18;
        } else {
            total = 10 * 18 + (meses - 10) * 25;
        }
        return total;
    }

    public String modalidad() {
        return "estudiante";
    }
}
