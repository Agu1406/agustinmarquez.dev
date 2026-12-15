package ev2.ut5_pooexcepcionesio.u05repaso.teoria.U01_RepasoPooYExcepciones;

/**
 * Cuenta bancaria con saldo encapsulado y contador static.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Cuenta {
    private static int totalCuentas = 0;
    private final String titular;
    private double saldo;

    public Cuenta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
        totalCuentas++;
    }

    public static int getTotalCuentas() {
        return totalCuentas;
    }

    public void ingresar(double cantidad) {
        if (cantidad > 0) {
            saldo += cantidad;
        }
    }

    public void retirar(double cantidad) throws SaldoInsuficienteException {
        if (cantidad > saldo) {
            throw new SaldoInsuficienteException("Faltan " + (cantidad - saldo) + " euros");
        }
        saldo -= cantidad;
    }

    public String describir() {
        return "Cuenta de " + titular + " con " + saldo + " euros";
    }
}
