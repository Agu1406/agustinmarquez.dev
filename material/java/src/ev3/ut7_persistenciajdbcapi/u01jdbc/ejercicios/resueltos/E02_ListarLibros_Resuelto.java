package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

/**
 * OBJETIVO: Lista los libros de la tabla libros ordenados por id con el formato [id] titulo, una
 * linea por libro. Usa Statement, ResultSet y while (filas.next()).
 *
 * SOLUCIÓN: Un SELECT id, titulo FROM libros ORDER BY id con Statement. El while recorre las filas
 * y cada una se imprime con el formato pedido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ListarLibros_Resuelto {

    public static void main(String[] args) {
        String sql;
        int id;
        String titulo;

        sql = "SELECT id, titulo FROM libros ORDER BY id";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            while (filas.next()) {
                id = filas.getInt("id");
                titulo = filas.getString("titulo");
                System.out.println("[" + id + "] " + titulo);
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
