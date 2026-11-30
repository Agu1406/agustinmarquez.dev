/**
 * OBJETIVO: Capturar SQLException con SQLState.
 *
 * SOLUCION: Mensaje y codigo en consola.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

import java.sql.SQLException;

public class E07_ExcepcionSql_Resuelto {
    static void insertarDuplicado() throws SQLException {
        throw new SQLException("Duplicate entry for key PRIMARY", "23000");
    }
    public static void main(String[] args) {
        try {
            insertarDuplicado();
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState());
        }
    }
}
