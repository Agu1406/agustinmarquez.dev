package ev2.EX2.E12_ExamenRA246.E04_EntradasMuseo;

/**
 * Entrada estudiante: 7 €.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Estudiante extends Entrada {
    public Estudiante(String nombre) {
        super(nombre);
    }

    public double importe() {
        return 7.0;
    }

    public String tipo() {
        return "estudiante";
    }
}
