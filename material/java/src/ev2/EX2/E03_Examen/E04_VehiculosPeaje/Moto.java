package ev2.EX2.E03_Examen.E04_VehiculosPeaje;

/**
 * Moto: 1,50 EUR fijos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Moto extends Vehiculo {
    public Moto(String matricula, int ejes) throws TipoInvalidoException {
        super(matricula, ejes);
    }

    public double importe() {
        return 1.50;
    }

    public String tipo() {
        return "moto";
    }
}
