package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

/**
 * OBJETIVO: Imprime Total de libros: N usando SELECT COUNT(*). Recuerda que COUNT devuelve una
 * sola fila.
 *
 * SOLUCIÓN: SELECT COUNT(*) AS total FROM libros. Como solo hay una fila se lee con if
 * (filas.next()) y getInt(total).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ContarLibros_Resuelto {

    public static void main(String[] args) {
        String sql;

        sql = "SELECT COUNT(*) AS total FROM libros";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            if (filas.next()) {
                System.out.println("Total de libros: " + filas.getInt("total"));
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
