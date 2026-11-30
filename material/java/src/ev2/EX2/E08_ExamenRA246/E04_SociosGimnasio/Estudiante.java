package ev2.EX2.E08_ExamenRA246.E04_SociosGimnasio;
/**
 * Estudiante.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Estudiante extends Socio {
    public Estudiante(String n, int m) { super(n, m); }
    public double importe() {
        if (meses <= 10) return meses * 18;
        return 10 * 18 + (meses - 10) * 25;
    }
    public String modalidad() { return "estudiante"; }
}
