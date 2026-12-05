package ev2.EX2.E10_ExamenRA246.E04_VehiculosPeaje;

/**
 * Moto: 1,50 € fijos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Moto extends Vehiculo {
    public Moto(String matricula, int ejes) {
        super(matricula, ejes);
    }

    public double importe() {
        return 1.50;
    }

    public String tipo() {
        return "moto";
    }
}
