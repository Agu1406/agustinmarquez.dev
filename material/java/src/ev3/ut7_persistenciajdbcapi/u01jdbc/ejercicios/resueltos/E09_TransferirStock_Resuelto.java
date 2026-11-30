package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

/**
 * OBJETIVO: Mueve 3 unidades de stock del libro 1 al libro 2 en una transaccion: desactiva el
 * autocommit, resta al origen (solo si hay stock), suma al destino y haz commit. Si algo falla,
 * rollback.
 *
 * SOLUCIÓN: setAutoCommit(false), dos UPDATE y commit al final. Si el UPDATE de restar no afecta a
 * ninguna fila se lanza SQLException y el catch hace rollback.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_TransferirStock_Resuelto {

    public static void main(String[] args) {
        String sqlRestar;
        String sqlSumar;
        int cantidad;
        int filasRestadas;

        sqlRestar = "UPDATE libros SET stock = stock - ? WHERE id = ? AND stock >= ?";
        sqlSumar = "UPDATE libros SET stock = stock + ? WHERE id = ?";
        cantidad = 3;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            conexion.setAutoCommit(false);

            try (PreparedStatement restar = conexion.prepareStatement(sqlRestar);
                 PreparedStatement sumar = conexion.prepareStatement(sqlSumar)) {

                restar.setInt(1, cantidad);
                restar.setInt(2, 1);
                restar.setInt(3, cantidad);
                filasRestadas = restar.executeUpdate();

                if (filasRestadas == 0) {
                    throw new SQLException("Stock insuficiente");
                }

                sumar.setInt(1, cantidad);
                sumar.setInt(2, 2);
                sumar.executeUpdate();

                conexion.commit();
                System.out.println("Commit: transferencia hecha");
            } catch (SQLException e) {
                conexion.rollback();
                System.out.println("Rollback: " + e.getMessage());
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
