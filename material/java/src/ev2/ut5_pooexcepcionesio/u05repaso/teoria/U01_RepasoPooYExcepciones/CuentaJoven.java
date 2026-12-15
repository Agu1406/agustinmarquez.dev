package ev2.ut5_pooexcepcionesio.u05repaso.teoria.U01_RepasoPooYExcepciones;

/**
 * Subclase de {@link Cuenta} con descripcion propia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class CuentaJoven extends Cuenta {
    public CuentaJoven(String titular, double saldo) {
        super(titular, saldo);
    }

    @Override
    public String describir() {
        return "Cuenta joven. " + super.describir();
    }
}
