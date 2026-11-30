package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

/**
 * OBJETIVO: Inserta un libro con PreparedStatement: titulo Introduccion a JDBC, autor Clase FP,
 * precio 19.99 y stock 10. Imprime Nuevo id: X con el id generado, o Nuevo id: -1 si no se
 * obtiene.
 *
 * SOLUCIÓN: INSERT con cuatro marcadores ? y RETURN_GENERATED_KEYS. Tras executeUpdate se lee
 * getGeneratedKeys y se imprime el id.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_InsertarLibro_Resuelto {

    public static void main(String[] args) {
        String sql;
        int idNuevo;

        sql = "INSERT INTO libros (titulo, autor, precio, stock) VALUES (?, ?, ?, ?)";
        idNuevo = -1;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            preparada.setString(1, "Introduccion a JDBC");
            preparada.setString(2, "Clase FP");
            preparada.setDouble(3, 19.99);
            preparada.setInt(4, 10);
            preparada.executeUpdate();

            try (ResultSet claves = preparada.getGeneratedKeys()) {
                if (claves.next()) {
                    idNuevo = claves.getInt(1);
                }
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }

        System.out.println("Nuevo id: " + idNuevo);
    }
}
