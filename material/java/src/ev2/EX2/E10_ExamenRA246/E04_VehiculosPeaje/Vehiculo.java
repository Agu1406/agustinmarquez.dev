package ev2.EX2.E10_ExamenRA246.E04_VehiculosPeaje;

/**
 * Vehículo abstracto del peaje.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public abstract class Vehiculo {
    protected String matricula;
    protected int ejes;

    public Vehiculo(String matricula, int ejes) {
        this.matricula = matricula;
        this.ejes = ejes;
    }

    public abstract double importe();

    public abstract String tipo();

    public String getMatricula() {
        return matricula;
    }
}
