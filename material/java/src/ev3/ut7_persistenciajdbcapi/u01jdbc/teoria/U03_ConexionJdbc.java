package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.SQLException;

/**
 * Teoria: primera conexion JDBC, metadatos de la base de datos y errores frecuentes (RA9,
 * criterios a y b).
 *
 * Objetivo: abrir y cerrar una Connection con try-with-resources, leer DatabaseMetaData y
 * reconocer los fallos tipicos de conexion.
 *
 * Requisitos: MySQL activo en XAMPP, jdbc_teoria.sql ejecutado y Connector/J en el classpath.
 * Credenciales en U02_JdbcTeoriaConnection.
 *
 * Una Connection es la sesion con la base de datos. Es un recurso caro: se abre, se usa y se
 * cierra. try-with-resources la cierra aunque haya excepcion, sin escribir finally.
 *
 * DatabaseMetaData describe el servidor y el driver (producto, version, URL). Sirve para comprobar
 * a que base te has conectado.
 *
 * SQLException trae tres datos utiles: getMessage (texto), getSQLState (codigo estandar de cinco
 * caracteres) y getErrorCode (codigo propio del fabricante).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_ConexionJdbc {

    public static void main(String[] args) {
        System.out.println("1) CONEXION BASICA");
        ejemploConexionBasica();
        System.out.println("\n2) METADATOS DE LA BASE DE DATOS");
        ejemploMetadatos();
        System.out.println("\n3) ERRORES FRECUENTES");
        ejemploErroresComunes();
    }

    private static void ejemploConexionBasica() {
        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            System.out.println("Conectado correctamente.");
            System.out.println("Cerrada? " + conexion.isClosed());
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void ejemploMetadatos() {
        DatabaseMetaData metadatos;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            metadatos = conexion.getMetaData();
            System.out.println("Producto: " + metadatos.getDatabaseProductName());
            System.out.println("Version: " + metadatos.getDatabaseProductVersion());
            System.out.println("Driver: " + metadatos.getDriverName());
            System.out.println("URL: " + metadatos.getURL());
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void ejemploErroresComunes() {
        System.out.println("- Communications link failure: MySQL esta parado en XAMPP");
        System.out.println("- Unknown database: falta ejecutar jdbc_teoria.sql");
        System.out.println("- ClassNotFoundException del driver: falta el jar en el classpath");
        System.out.println("- Access denied: revisa USUARIO y CLAVE en U02_JdbcTeoriaConnection");
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
        System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());
    }
}
