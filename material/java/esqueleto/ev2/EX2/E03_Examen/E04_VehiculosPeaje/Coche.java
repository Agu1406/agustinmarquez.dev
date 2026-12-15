package ev2.EX2.E03_Examen.E04_VehiculosPeaje;

/**
 * Coche: 1 EUR por eje.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Coche extends Vehiculo {
    public Coche(String matricula, int ejes) throws TipoInvalidoException {
        super(matricula, ejes);
    }

    public double importe() {
        return ejes * 1.0;
    }

    public String tipo() {
        return "coche";
    }
}
