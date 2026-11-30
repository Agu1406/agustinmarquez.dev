package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

/**
 * Teoria: PreparedStatement con INSERT, UPDATE y DELETE, y por que no se concatena SQL (RA9,
 * criterios c y e).
 *
 * Objetivo: ejecutar el CRUD completo con parametros seguros.
 *
 * PreparedStatement lleva el SQL con marcadores de posicion (?) y los valores se asignan con
 * setString, setInt, setDouble, etc. La numeracion de los ? empieza en 1.
 *
 * executeUpdate devuelve el numero de filas afectadas: mayor que 0 significa que el UPDATE o
 * DELETE encontro algo. Con RETURN_GENERATED_KEYS se recupera el id AUTO_INCREMENT del INSERT con
 * getGeneratedKeys.
 *
 * Inyeccion SQL: si se concatena la entrada del usuario dentro del SQL, un texto como ' OR '1'='1
 * cambia el significado de la consulta. Con ? el valor viaja aparte y nunca se interpreta como
 * SQL.
 *
 * Este demo hace INSERT, UPDATE, SELECT por id y DELETE sobre la tabla libros, y termina con una
 * comparacion de concatenar frente a usar parametros.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_PreparedStatementCrud {

    public static void main(String[] args) {
        int idNuevo;
        boolean actualizado;
        boolean borrado;

        idNuevo = insertarLibro("Patrones de diseno", "GoF", 42.00, 3);
        System.out.println("Insertado id: " + idNuevo);

        if (idNuevo > 0) {
            actualizado = actualizarPrecio(idNuevo, 38.50);
            System.out.println("Precio actualizado? " + actualizado);

            mostrarLibro(idNuevo);

            borrado = eliminarLibro(idNuevo);
            System.out.println("Eliminado? " + borrado);
        }

        demoInyeccionSql();
    }

    private static int insertarLibro(String titulo, String autor, double precio, int stock) {
        String sql;

        sql = "INSERT INTO libros (titulo, autor, precio, stock) VALUES (?, ?, ?, ?)";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            preparada.setString(1, titulo);
            preparada.setString(2, autor);
            preparada.setDouble(3, precio);
            preparada.setInt(4, stock);
            preparada.executeUpdate();

            try (ResultSet claves = preparada.getGeneratedKeys()) {
                if (claves.next()) {
                    return claves.getInt(1);
                }
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
        return -1;
    }

    private static boolean actualizarPrecio(int id, double nuevoPrecio) {
        String sql;

        sql = "UPDATE libros SET precio = ? WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setDouble(1, nuevoPrecio);
            preparada.setInt(2, id);
            return preparada.executeUpdate() > 0;
        } catch (SQLException e) {
            imprimirError(e);
            return false;
        }
    }

    private static void mostrarLibro(int id) {
        String sql;

        sql = "SELECT titulo, precio FROM libros WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setInt(1, id);
            try (ResultSet filas = preparada.executeQuery()) {
                if (filas.next()) {
                    System.out.println("  " + filas.getString("titulo") + " cuesta " + filas.getDouble("precio") + " EUR");
                }
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static boolean eliminarLibro(int id) {
        String sql;

        sql = "DELETE FROM libros WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setInt(1, id);
            return preparada.executeUpdate() > 0;
        } catch (SQLException e) {
            imprimirError(e);
            return false;
        }
    }

    private static void demoInyeccionSql() {
        String entradaMaliciosa;

        entradaMaliciosa = "' OR '1'='1";
        System.out.println("\nPor que no concatenar SQL");
        System.out.println("Entrada del usuario: " + entradaMaliciosa);
        System.out.println("Mal (concatenacion): SELECT * FROM libros WHERE titulo = '" + entradaMaliciosa + "'");
        System.out.println("Bien (PreparedStatement): SELECT * FROM libros WHERE titulo = ?  (el valor viaja aparte)");
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
    }
}
