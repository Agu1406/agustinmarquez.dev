package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

/**
 * OBJETIVO: Elimina de la tabla libros los que tengan el titulo Introduccion a JDBC (los
 * insertados en E03) con un DELETE parametrizado e imprime cuantos se han borrado.
 *
 * SOLUCIÓN: DELETE FROM libros WHERE titulo = ? con setString. executeUpdate devuelve el numero de
 * filas borradas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_EliminarPorTitulo_Resuelto {

    public static void main(String[] args) {
        String sql;
        int filasBorradas;

        sql = "DELETE FROM libros WHERE titulo = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setString(1, "Introduccion a JDBC");
            filasBorradas = preparada.executeUpdate();

            System.out.println("Libros borrados: " + filasBorradas);
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
