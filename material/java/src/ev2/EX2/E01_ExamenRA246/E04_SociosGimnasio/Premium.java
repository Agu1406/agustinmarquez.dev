package ev2.EX2.E01_ExamenRA246.E04_SociosGimnasio;

/**
 * Premium.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Premium extends Socio {
    public Premium(String nombre, int meses) {
        super(nombre, meses);
    }

    public double importe() {
        double total;

        total = meses * 40;
        if (meses >= 12) {
            total *= 0.9;
        }
        return total;
    }

    public String modalidad() {
        return "premium";
    }
}
