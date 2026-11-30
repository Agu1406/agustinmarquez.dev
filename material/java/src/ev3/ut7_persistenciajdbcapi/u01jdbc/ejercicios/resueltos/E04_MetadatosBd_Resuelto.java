package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.SQLException;

/**
 * OBJETIVO: Imprime el nombre del producto, la version y el nombre del driver de la base de datos
 * usando DatabaseMetaData, una linea para cada dato.
 *
 * SOLUCIÓN: conexion.getMetaData() devuelve el DatabaseMetaData. Sus metodos
 * getDatabaseProductName, getDatabaseProductVersion y getDriverName dan los tres datos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_MetadatosBd_Resuelto {

    public static void main(String[] args) {
        DatabaseMetaData metadatos;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            metadatos = conexion.getMetaData();
            System.out.println("Producto: " + metadatos.getDatabaseProductName());
            System.out.println("Version: " + metadatos.getDatabaseProductVersion());
            System.out.println("Driver: " + metadatos.getDriverName());
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
