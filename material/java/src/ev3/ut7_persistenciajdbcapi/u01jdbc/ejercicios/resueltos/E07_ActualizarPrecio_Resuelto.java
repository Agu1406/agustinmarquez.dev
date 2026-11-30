package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

/**
 * OBJETIVO: Cambia el precio del libro con id 1 a 25.50 con un UPDATE parametrizado e imprime
 * cuantas filas se han modificado. Si son 0, avisa de que el id no existe.
 *
 * SOLUCIÓN: UPDATE libros SET precio = ? WHERE id = ?. executeUpdate devuelve las filas afectadas;
 * si es 0 no habia ningun libro con ese id.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ActualizarPrecio_Resuelto {

    public static void main(String[] args) {
        String sql;
        int filasAfectadas;

        sql = "UPDATE libros SET precio = ? WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setDouble(1, 25.50);
            preparada.setInt(2, 1);
            filasAfectadas = preparada.executeUpdate();

            System.out.println("Filas modificadas: " + filasAfectadas);
            if (filasAfectadas == 0) {
                System.out.println("No existe ningun libro con ese id.");
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
