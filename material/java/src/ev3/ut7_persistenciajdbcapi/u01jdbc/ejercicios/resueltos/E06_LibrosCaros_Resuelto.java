package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

/**
 * OBJETIVO: Lista titulo y precio de los libros con precio mayor que un minimo (30.0), del mas
 * caro al mas barato. El minimo debe ir como parametro de un PreparedStatement, no concatenado.
 *
 * SOLUCIÓN: SELECT con WHERE precio > ? y ORDER BY precio DESC. setDouble(1, precioMinimo) asigna
 * el parametro y executeQuery devuelve las filas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_LibrosCaros_Resuelto {

    public static void main(String[] args) {
        String sql;
        double precioMinimo;

        sql = "SELECT titulo, precio FROM libros WHERE precio > ? ORDER BY precio DESC";
        precioMinimo = 30.0;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setDouble(1, precioMinimo);

            try (ResultSet filas = preparada.executeQuery()) {
                while (filas.next()) {
                    System.out.println(filas.getString("titulo") + ": " + filas.getDouble("precio") + " EUR");
                }
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
