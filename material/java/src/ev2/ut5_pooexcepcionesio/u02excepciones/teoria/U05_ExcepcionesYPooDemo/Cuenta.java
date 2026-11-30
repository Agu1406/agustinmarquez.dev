package ev2.ut5_pooexcepcionesio.u02excepciones.teoria.U05_ExcepcionesYPooDemo;

/**
 * Cuenta.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Cuenta {
    private final String titular;
    private double saldo;

    Cuenta(String titular, double saldoInicial) {
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    public String getTitular() {
        return titular;
    }

    public double getSaldo() {
        return saldo;
    }

    /**
     * Resta importe del saldo o lanza IllegalArgumentException si el importe es
     * menor o igual que cero o si el saldo no alcanza.
     */
    public void retirar(double importe) {
        if (importe <= 0) {
            throw new IllegalArgumentException("El importe debe ser positivo.");
        }
        if (importe > saldo) {
            throw new IllegalArgumentException(
                    "Saldo insuficiente (saldo=" + saldo + ", importe=" + importe + ").");
        }
        saldo -= importe;
    }
}
