package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

/**
 * Teoria: clase de utilidad que abre la conexion a la base de datos JdbcTeoria. La usan los demos
 * U03 a U06 y todos los ejercicios de u01jdbc.
 *
 * Objetivo: centralizar URL, usuario y contrasena en un solo sitio (DRY) para que cambiar de
 * servidor no obligue a tocar cada ejercicio.
 *
 * Datos por defecto de XAMPP: host localhost, puerto 3306, usuario root y contrasena vacia. La URL
 * lleva useSSL=false, allowPublicKeyRetrieval=true y serverTimezone=UTC para evitar avisos de
 * MySQL 8.
 *
 * Class.forName carga el driver de forma explicita. Desde JDBC 4 no es obligatorio, pero se deja
 * por didactica y para dar un mensaje claro si falta el jar.
 *
 * El constructor es privado porque la clase solo tiene metodos estaticos. El main hace una prueba
 * rapida: abre la conexion, imprime el AutoCommit y la cierra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_JdbcTeoriaConnection {

    private static final String HOST = "localhost";
    private static final int PUERTO = 3306;
    private static final String BASE_DATOS = "JdbcTeoria";
    private static final String USUARIO = "root";
    private static final String CLAVE = "";

    private U02_JdbcTeoriaConnection() {
    }

    public static Connection getConnection() throws SQLException {
        String url;
        Properties propiedades;

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            throw new SQLException("No se encontro el driver MySQL. Anade mysql-connector-j.jar al classpath.", e);
        }

        url = "jdbc:mysql://" + HOST + ":" + PUERTO + "/" + BASE_DATOS
                + "?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";

        propiedades = new Properties();
        propiedades.setProperty("user", USUARIO);
        propiedades.setProperty("password", CLAVE);
        return DriverManager.getConnection(url, propiedades);
    }

    public static void main(String[] args) {
        try (Connection conexion = getConnection()) {
            System.out.println("Conexion OK a " + BASE_DATOS + " en " + HOST + ":" + PUERTO);
            System.out.println("AutoCommit: " + conexion.getAutoCommit());
        } catch (SQLException e) {
            System.err.println("Error SQL: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());
        }
    }
}
