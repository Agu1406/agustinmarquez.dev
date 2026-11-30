package ev3.EX3.E01_ExamenRA3ev.E04_AlmacenJdbc;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Locale;
import java.util.Scanner;
/**
 * Almacén JDBC — resuelto. Requiere H2 en runtime.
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
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:almacen;MODE=MySQL", "sa", "")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE producto (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(40) NOT NULL, stock INT NOT NULL, precio DECIMAL(8,2) NOT NULL)");
            }
            int cantidad = teclado.nextInt();
            int indice = 0;
            try (PreparedStatement insert = con.prepareStatement("INSERT INTO producto(nombre, stock, precio) VALUES (?,?,?)")) {
                while (indice < cantidad) {
                    insert.setString(1, teclado.next());
                    insert.setInt(2, teclado.nextInt());
                    insert.setDouble(3, teclado.nextDouble());
                    insert.executeUpdate();
                    indice++;
                }
            }
            teclado.nextLine();
            String linea = teclado.nextLine();
            while (!linea.equals("FIN")) {
                String[] partes = linea.split(" ");
                if (partes[0].equals("VENTA")) {
                    int id = Integer.parseInt(partes[1]);
                    int unidades = Integer.parseInt(partes[2]);
                    try (PreparedStatement sel = con.prepareStatement("SELECT nombre, stock FROM producto WHERE id=?")) {
                        sel.setInt(1, id);
                        try (ResultSet rs = sel.executeQuery()) {
                            if (!rs.next()) {
                                System.out.println("No existe el producto " + id);
                            } else {
                                String nombre = rs.getString(1);
                                int stock = rs.getInt(2);
                                if (stock < unidades) {
                                    System.out.println("Sin stock de " + nombre + ": quedan " + stock);
                                } else {
                                    try (PreparedStatement upd = con.prepareStatement("UPDATE producto SET stock=stock-? WHERE id=?")) {
                                        upd.setInt(1, unidades);
                                        upd.setInt(2, id);
                                        upd.executeUpdate();
                                    }
                                    System.out.println("Vendidas " + unidades + " de " + nombre);
                                }
                            }
                        }
                    }
                } else if (partes[0].equals("REPONER")) {
                    int id = Integer.parseInt(partes[1]);
                    int unidades = Integer.parseInt(partes[2]);
                    try (PreparedStatement upd = con.prepareStatement("UPDATE producto SET stock=stock+? WHERE id=?")) {
                        upd.setInt(1, unidades);
                        upd.setInt(2, id);
                        int filas = upd.executeUpdate();
                        if (filas == 0) {
                            System.out.println("No existe el producto " + id);
                        } else {
                            System.out.println("Repuesto el producto " + id + ": +" + unidades);
                        }
                    }
                }
                linea = teclado.nextLine();
            }
            boolean huboBajo = false;
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery(
                         "SELECT nombre, stock FROM producto WHERE stock < 5 ORDER BY stock, nombre")) {
                while (rs.next()) {
                    if (!huboBajo) {
                        System.out.println("Stock bajo:");
                        huboBajo = true;
                    }
                    System.out.println("- " + rs.getString(1) + " (" + rs.getInt(2) + ")");
                }
            }
            if (!huboBajo) {
                System.out.println("Stock bajo: ninguno");
            }
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT SUM(stock*precio) FROM producto")) {
                rs.next();
                System.out.printf(Locale.US, "Valor del almacén: %.2f €%n", rs.getDouble(1));
            }
        }
    }
}
