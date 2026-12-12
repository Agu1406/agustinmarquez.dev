package ev2.EX2.E03_ExamenRA246.E04_VehiculosPeaje;

/**
 * Camión: 1,20 € por eje y 2 € extra si ejes ≥ 4.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Camion extends Vehiculo {
    public Camion(String matricula, int ejes) {
        super(matricula, ejes);
    }

    public double importe() {
        double total;

        total = ejes * 1.20;
        if (ejes >= 4) {
            total = total + 2.0;
        }
        return total;
    }

    public String tipo() {
        return "camion";
    }
}
