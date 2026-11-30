package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

/**
 * Teoria: transacciones con commit y rollback, y encadenado de SQLException (RA9).
 *
 * Objetivo: agrupar varias sentencias en una unidad atomica: o se aplican todas o no se aplica
 * ninguna.
 *
 * Por defecto cada sentencia se confirma sola (autocommit activado). Para agrupar se llama a
 * setAutoCommit(false), se ejecutan las sentencias y se termina con commit(). Si algo falla,
 * rollback() deshace todo desde el ultimo commit.
 *
 * Buena practica: guardar el valor anterior de autocommit y restaurarlo en el finally, porque la
 * conexion puede reutilizarse.
 *
 * Ejemplo del demo: transferir stock de un libro a otro. Primero se resta al origen (solo si hay
 * stock suficiente) y despues se suma al destino. Si el origen no tiene stock se lanza una
 * SQLException y el rollback deja la tabla igual que estaba.
 *
 * SQLException puede encadenar causas con getNextException; el metodo imprimirError las recorre.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_Transacciones {

    public static void main(String[] args) {
        System.out.println("1) TRANSFERENCIA CORRECTA");
        transferirStock(1, 2, 2);
        System.out.println("\n2) TRANSFERENCIA IMPOSIBLE (rollback)");
        transferirStock(1, 2, 9999);
        System.out.println("  Los datos no deben haber cambiado por el rollback.");
    }

    private static void transferirStock(int idOrigen, int idDestino, int cantidad) {
        String sqlRestar;
        String sqlSumar;
        boolean autoCommitAnterior;
        int filasRestadas;

        sqlRestar = "UPDATE libros SET stock = stock - ? WHERE id = ? AND stock >= ?";
        sqlSumar = "UPDATE libros SET stock = stock + ? WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            autoCommitAnterior = conexion.getAutoCommit();
            conexion.setAutoCommit(false);

            try (PreparedStatement restar = conexion.prepareStatement(sqlRestar);
                 PreparedStatement sumar = conexion.prepareStatement(sqlSumar)) {

                restar.setInt(1, cantidad);
                restar.setInt(2, idOrigen);
                restar.setInt(3, cantidad);
                filasRestadas = restar.executeUpdate();

                if (filasRestadas == 0) {
                    throw new SQLException("Stock insuficiente en el libro origen");
                }

                sumar.setInt(1, cantidad);
                sumar.setInt(2, idDestino);
                sumar.executeUpdate();

                conexion.commit();
                System.out.println("  Transaccion confirmada (commit).");
            } catch (SQLException e) {
                conexion.rollback();
                System.out.println("  Transaccion revertida (rollback): " + e.getMessage());
            } finally {
                conexion.setAutoCommit(autoCommitAnterior);
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void imprimirError(SQLException e) {
        SQLException causa;

        System.err.println("SQLException: " + e.getMessage());
        System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());

        causa = e.getNextException();
        while (causa != null) {
            System.err.println("  Causa encadenada: " + causa.getMessage());
            causa = causa.getNextException();
        }
    }
}
