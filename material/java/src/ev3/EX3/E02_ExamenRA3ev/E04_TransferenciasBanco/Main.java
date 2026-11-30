package ev3.EX3.E02_ExamenRA3ev.E04_TransferenciasBanco;
import java.sql.*;
import java.util.*;
/**
 * Transferencias — pendiente. H2 en runtime.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco;MODE=MySQL", "sa", "")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE cuenta (id INT PRIMARY KEY, titular VARCHAR(40) NOT NULL, saldo DECIMAL(10,2) NOT NULL)");
                st.execute("CREATE TABLE movimiento (id INT AUTO_INCREMENT PRIMARY KEY, origen INT NOT NULL, destino INT NOT NULL, importe DECIMAL(10,2) NOT NULL)");
            }
            // TODO
        }
    }
}
