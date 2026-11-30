package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Teoria: correspondencia entre tipos SQL de MySQL y tipos Java, y metodos get/set del ResultSet y
 * PreparedStatement (RA9). Demo sin base de datos.
 *
 * Objetivo: elegir el metodo correcto para leer o escribir cada columna.
 *
 * INT se lee con getInt, BIGINT con getLong, DECIMAL con getBigDecimal (o getDouble si no importa
 * la precision), VARCHAR y TEXT con getString, DATE con getDate, TIMESTAMP con getTimestamp y
 * TINYINT(1) o BOOLEAN con getBoolean.
 *
 * Los tipos primitivos de ResultSet devuelven 0 o false cuando la columna es NULL. Para distinguir
 * un NULL real se llama a wasNull() justo despues del get, o se usa getObject, que devuelve null.
 *
 * En PreparedStatement existe el mismo juego de metodos set. Para escribir un NULL se usa
 * setNull(posicion, java.sql.Types.XXX).
 *
 * Este demo imprime la tabla de equivalencias y simula una fila con una columna nula para mostrar
 * el problema de los primitivos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U07_TiposSqlYJava {

    public static void main(String[] args) {
        Map<String, String> equivalencias;
        Map<String, Object> fila;
        Object stock;

        equivalencias = new LinkedHashMap<>();
        equivalencias.put("INT", "int / getInt / setInt");
        equivalencias.put("BIGINT", "long / getLong / setLong");
        equivalencias.put("DECIMAL(8,2)", "BigDecimal / getBigDecimal / setBigDecimal");
        equivalencias.put("DOUBLE", "double / getDouble / setDouble");
        equivalencias.put("VARCHAR(100)", "String / getString / setString");
        equivalencias.put("DATE", "java.sql.Date / getDate / setDate");
        equivalencias.put("TIMESTAMP", "java.sql.Timestamp / getTimestamp / setTimestamp");
        equivalencias.put("BOOLEAN", "boolean / getBoolean / setBoolean");

        System.out.println("Tipo SQL -> tipo Java / lectura / escritura");
        for (String tipoSql : equivalencias.keySet()) {
            System.out.println("  " + tipoSql + " -> " + equivalencias.get(tipoSql));
        }

        fila = new LinkedHashMap<>();
        fila.put("titulo", "Java Basico");
        fila.put("stock", null);

        stock = fila.get("stock");
        System.out.println("\nColumna stock con NULL");
        System.out.println("  getInt devolveria 0 (no distingue NULL de cero)");
        System.out.println("  getObject devuelve: " + stock + " (aqui si se distingue)");
    }
}
