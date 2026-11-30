package ev3.EX3.E02_ExamenRA3ev.E01_SaldoException;

/**
 * Ver enunciado.md E01 EX3.
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Cuenta {
    private double saldo;

    public Cuenta(double saldo) {
        this.saldo = saldo;
    }

    public void retirar(double importe) throws SaldoInsuficienteException {
        if (importe > saldo) {
            throw new SaldoInsuficienteException("Saldo insuficiente");
        }
        saldo -= importe;
    }

    public double getSaldo() {
        return saldo;
    }
}
