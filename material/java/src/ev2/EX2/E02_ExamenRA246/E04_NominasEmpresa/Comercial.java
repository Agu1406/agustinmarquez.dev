package ev2.EX2.E02_ExamenRA246.E04_NominasEmpresa;

/**
 * Comercial.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Comercial extends Empleado {
    private double base;
    private double ventas;

    public Comercial(String nombre, double base, double ventas) {
        super(nombre);
        this.base = base;
        this.ventas = ventas;
    }

    public double salario() {
        return base + ventas * 0.05;
    }

    public String tipo() {
        return "comercial";
    }
}
