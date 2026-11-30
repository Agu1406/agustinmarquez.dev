package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.SQLException;

/**
 * OBJETIVO: Abre una conexion a JdbcTeoria con try-with-resources e imprime Conexion OK si no esta
 * cerrada. Si falla, imprime getMessage y getSQLState de la SQLException.
 *
 * SOLUCIÓN: getConnection va en el parentesis del try. Dentro se comprueba isClosed y se imprime.
 * El catch muestra el mensaje y el SQLState.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_ProbarConexion_Resuelto {

    public static void main(String[] args) {
        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            if (!conexion.isClosed()) {
                System.out.println("Conexion OK");
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState());
        }
    }
}
