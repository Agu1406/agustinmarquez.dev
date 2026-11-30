package ev3.EX3.E02_ExamenRA3ev.E04_TransferenciasBanco;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Locale;
import java.util.Scanner;
/**
 * Transferencias — resuelto. H2 en runtime.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco;MODE=MySQL", "sa", "")) {
            con.setAutoCommit(false);
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE cuenta (id INT PRIMARY KEY, titular VARCHAR(40) NOT NULL, saldo DECIMAL(10,2) NOT NULL)");
                st.execute("CREATE TABLE movimiento (id INT AUTO_INCREMENT PRIMARY KEY, origen INT NOT NULL, destino INT NOT NULL, importe DECIMAL(10,2) NOT NULL)");
            }
            int cantidad = teclado.nextInt();
            int indice = 0;
            try (PreparedStatement ins = con.prepareStatement("INSERT INTO cuenta(id, titular, saldo) VALUES (?,?,?)")) {
                while (indice < cantidad) {
                    ins.setInt(1, teclado.nextInt());
                    ins.setString(2, teclado.next());
                    ins.setDouble(3, teclado.nextDouble());
                    ins.executeUpdate();
                    indice++;
                }
            }
            con.commit();
            teclado.nextLine();
            String linea = teclado.nextLine();
            while (!linea.equals("FIN")) {
                String[] partes = linea.split(" ");
                int origen = Integer.parseInt(partes[0]);
                int destino = Integer.parseInt(partes[1]);
                double importe = Double.parseDouble(partes[2]);
                try {
                    int filasOrigen;
                    try (PreparedStatement upd = con.prepareStatement("UPDATE cuenta SET saldo=saldo-? WHERE id=? AND saldo>=?")) {
                        upd.setDouble(1, importe);
                        upd.setInt(2, origen);
                        upd.setDouble(3, importe);
                        filasOrigen = upd.executeUpdate();
                    }
                    if (filasOrigen == 0) {
                        con.rollback();
                        System.out.printf(Locale.US, "Rechazada: %.2f € de %d a %d (no hay saldo)%n", importe, origen, destino);
                    } else {
                        int filasDest;
                        try (PreparedStatement upd = con.prepareStatement("UPDATE cuenta SET saldo=saldo+? WHERE id=?")) {
                            upd.setDouble(1, importe);
                            upd.setInt(2, destino);
                            filasDest = upd.executeUpdate();
                        }
                        if (filasDest == 0) {
                            con.rollback();
                            System.out.printf(Locale.US, "Rechazada: %.2f € de %d a %d (no existe la cuenta %d)%n", importe, origen, destino, destino);
                        } else {
                            try (PreparedStatement mov = con.prepareStatement("INSERT INTO movimiento(origen,destino,importe) VALUES (?,?,?)")) {
                                mov.setInt(1, origen);
                                mov.setInt(2, destino);
                                mov.setDouble(3, importe);
                                mov.executeUpdate();
                            }
                            con.commit();
                            System.out.printf(Locale.US, "Hecha: %.2f € de %d a %d%n", importe, origen, destino);
                        }
                    }
                } catch (SQLException error) {
                    con.rollback();
                    throw error;
                }
                linea = teclado.nextLine();
            }
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT id, titular, saldo FROM cuenta ORDER BY id")) {
                while (rs.next()) {
                    System.out.printf(Locale.US, "%d %s: %.2f €%n", rs.getInt(1), rs.getString(2), rs.getDouble(3));
                }
            }
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM movimiento")) {
                rs.next();
                System.out.println("Movimientos: " + rs.getInt(1));
            }
        }
    }
}
