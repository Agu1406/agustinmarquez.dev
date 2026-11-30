package ev3.EX3.E02_ExamenRA3ev.E01_SaldoException;

/**
 * Ver enunciado.md E01 EX3.
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Cuenta cuenta = new Cuenta(100);
        try {
            cuenta.retirar(40);
            System.out.println("Saldo: " + cuenta.getSaldo());
            cuenta.retirar(100);
        } catch (SaldoInsuficienteException error) {
            System.out.println(error.getMessage());
        }
    }
}
