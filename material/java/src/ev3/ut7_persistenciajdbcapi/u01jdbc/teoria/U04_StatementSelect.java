package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

/**
 * Teoria: Statement y recorrido de ResultSet con SELECT (RA9, criterio d).
 *
 * Objetivo: ejecutar consultas de lectura y recorrer el resultado fila a fila.
 *
 * Patron: createStatement, executeQuery(sql) y while (filas.next()). El cursor del ResultSet
 * empieza antes de la primera fila; cada next() avanza una fila y devuelve false cuando no quedan
 * mas.
 *
 * Se lee por nombre de columna (getString, getInt, getDouble) o por posicion empezando en 1. Es
 * mas legible por nombre.
 *
 * COUNT(*) devuelve siempre una fila: se lee con if (filas.next()) y no con while.
 *
 * Statement sirve para SQL fijo, sin datos del usuario. En cuanto hay valores variables se usa
 * PreparedStatement (U05_PreparedStatementCrud).
 *
 * Tabla demo: libros en la base JdbcTeoria.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_StatementSelect {

    public static void main(String[] args) {
        System.out.println("1) LISTAR TODOS LOS LIBROS");
        listarTodos();
        System.out.println("\n2) CONTAR REGISTROS");
        contarLibros();
        System.out.println("\n3) SELECT CON WHERE (precio mayor que 30)");
        selectConCondicion();
    }

    private static void listarTodos() {
        String sql;
        int id;
        String titulo;
        String autor;
        double precio;
        int stock;

        sql = "SELECT id, titulo, autor, precio, stock FROM libros ORDER BY id";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            while (filas.next()) {
                id = filas.getInt("id");
                titulo = filas.getString("titulo");
                autor = filas.getString("autor");
                precio = filas.getDouble("precio");
                stock = filas.getInt("stock");
                System.out.printf("  [%d] %s - %s (%.2f EUR, stock %d)%n", id, titulo, autor, precio, stock);
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void contarLibros() {
        String sql;

        sql = "SELECT COUNT(*) AS total FROM libros";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            if (filas.next()) {
                System.out.println("Total libros: " + filas.getInt("total"));
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void selectConCondicion() {
        String sql;

        sql = "SELECT titulo, precio FROM libros WHERE precio > 30 ORDER BY precio DESC";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            while (filas.next()) {
                System.out.println("  " + filas.getString("titulo") + ": " + filas.getDouble("precio") + " EUR");
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
    }
}
