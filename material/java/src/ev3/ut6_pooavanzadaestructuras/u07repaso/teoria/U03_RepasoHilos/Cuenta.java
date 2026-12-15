package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria.U03_RepasoHilos;

/**
 * Cuenta con saldo protegido por synchronized.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Cuenta {
    private int saldo;

    synchronized void ingresar(int cantidad) {
        saldo += cantidad;
    }

    synchronized int getSaldo() {
        return saldo;
    }
}
