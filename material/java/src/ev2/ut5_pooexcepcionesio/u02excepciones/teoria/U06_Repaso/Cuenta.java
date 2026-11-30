package ev2.ut5_pooexcepcionesio.u02excepciones.teoria.U06_Repaso;

/**
 * Cuenta minima con saldo encapsulado.
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Cuenta {
    private double saldo;

    Cuenta(double saldoInicial) {
        this.saldo = saldoInicial;
    }

    public double getSaldo() {
        return saldo;
    }

    public void retirar(double importe) {
        if (importe <= 0) {
            throw new IllegalArgumentException("El importe debe ser positivo.");
        }
        if (importe > saldo) {
            throw new IllegalArgumentException("Saldo insuficiente.");
        }
        saldo -= importe;
    }
}
