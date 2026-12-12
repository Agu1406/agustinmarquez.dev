package ev2.EX2.E02_ExamenRA246.E04_NominasEmpresa;

/**
 * Por horas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class PorHoras extends Empleado {
    private int horas;
    private double precio;

    public PorHoras(String nombre, int horas, double precio) {
        super(nombre);
        this.horas = horas;
        this.precio = precio;
    }

    public double salario() {
        double total;

        if (horas <= 160) {
            total = horas * precio;
        } else {
            total = 160 * precio + (horas - 160) * precio * 1.5;
        }
        return total;
    }

    public String tipo() {
        return "por horas";
    }
}
