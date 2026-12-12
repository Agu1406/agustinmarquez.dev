package ev2.EX2.E01_ExamenRA246.E04_SociosGimnasio;

/**
 * Básico.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio
 *      GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Basico extends Socio {
    public Basico(String nombre, int meses) {
        super(nombre, meses);
    }

    public double importe() {
        return meses * 25;
    }

    public String modalidad() {
        return "básico";
    }
}
