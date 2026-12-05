package ev2.EX2.E12_ExamenRA246.E04_EntradasMuseo;

/**
 * Entrada general: 12 €.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class General extends Entrada {
    public General(String nombre) {
        super(nombre);
    }

    public double importe() {
        return 12.0;
    }

    public String tipo() {
        return "general";
    }
}
