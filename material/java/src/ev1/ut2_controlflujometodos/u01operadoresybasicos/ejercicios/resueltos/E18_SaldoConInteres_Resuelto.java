package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con un saldo de 1000.0 euros, aplica un 5 % de interés con {@code *=}
 * y resta una comisión de 12.5 con {@code -=}. Muestra el saldo final
 * con dos decimales.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code saldo *= 1.05} deja 1050.0 y {@code saldo -= 12.5} deja 1037.5.
 * Con {@code %.2f} sale 1037.50.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E18_SaldoConInteres_Resuelto {
    public static void main(String[] args) {
        double saldo = 1000.0;

        saldo *= 1.05;
        saldo -= 12.5;
        System.out.printf("Saldo final: %.2f%n", saldo);
    }
}
