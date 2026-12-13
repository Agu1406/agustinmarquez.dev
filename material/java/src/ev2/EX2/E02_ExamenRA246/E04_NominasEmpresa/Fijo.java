package ev2.EX2.E02_ExamenRA246.E04_NominasEmpresa;

/**
 * Fijo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Fijo extends Empleado {
    private double sueldo;

    public Fijo(String nombre, double sueldo) {
        super(nombre);
        this.sueldo = sueldo;
    }

    public double salario() {
        return sueldo;
    }

    public String tipo() {
        return "fijo";
    }
}
