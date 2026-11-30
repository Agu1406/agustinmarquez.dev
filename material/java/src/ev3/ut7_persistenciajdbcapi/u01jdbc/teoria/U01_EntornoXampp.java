package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

/**
 * Teoria: entorno de trabajo para JDBC (UT7, RA9). XAMPP, MySQL, Connector/J y los cinco pasos de
 * JDBC.
 *
 * Objetivo: tener el entorno listo antes de escribir la primera linea de JDBC y entender el
 * vocabulario basico (driver, URL, conexion, sentencia, resultado).
 *
 * 1. XAMPP: instala XAMPP (https://www.apachefriends.org/), abre el panel de control y arranca
 * MySQL. Apache solo hace falta si quieres phpMyAdmin en http://localhost/phpmyadmin (usuario
 * root, contrasena vacia). Si el puerto 3306 esta ocupado, otro MySQL esta corriendo y hay que
 * pararlo.
 *
 * 2. Conector: MySQL Connector/J es el driver que traduce las llamadas JDBC al protocolo de MySQL.
 * Se descarga de https://dev.mysql.com/downloads/connector/j/ (Platform Independent) y el jar debe
 * estar en el classpath. Sin el jar aparece ClassNotFoundException com.mysql.cj.jdbc.Driver.
 *
 * 3. Base de datos de teoria: ejecuta jdbc_teoria.sql (esta carpeta) en phpMyAdmin. Crea la base
 * JdbcTeoria con la tabla libros (id, titulo, autor, precio, stock) y unas filas de ejemplo. Todos
 * los demos y ejercicios de u01jdbc usan esa tabla.
 *
 * 4. Que es JDBC: Java Database Connectivity es la API estandar de Java para hablar con un SGBD
 * relacional. Los cinco pasos son: obtener Connection con DriverManager, crear Statement o
 * PreparedStatement, ejecutar SQL, recorrer el ResultSet si es un SELECT y cerrar los recursos.
 * Con try-with-resources el cierre es automatico.
 *
 * 5. RA9 frente a RA8: RA9 (este subtema) es JDBC y SQL a mano. RA8 (u03pooavanzado y u04bdoo) es
 * persistencia orientada a objetos y ORM.
 *
 * Orden de estudio del subtema: U01_EntornoXampp, U02_JdbcTeoriaConnection, U03_ConexionJdbc,
 * U04_StatementSelect, U05_PreparedStatementCrud, U06_Transacciones, U07_TiposSqlYJava,
 * U08_CierreDeRecursos. Despues, ejercicios E01 a E10 y la practica del Colegio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_EntornoXampp {

    public static void main(String[] args) {
        String host;
        int puerto;
        String baseDatos;
        String url;
        String[] pasos;
        int paso;

        host = "localhost";
        puerto = 3306;
        baseDatos = "JdbcTeoria";
        url = "jdbc:mysql://" + host + ":" + puerto + "/" + baseDatos;
        pasos = new String[] {
                "1. DriverManager.getConnection(url, usuario, clave)",
                "2. conexion.createStatement() o prepareStatement(sql)",
                "3. executeQuery (SELECT) o executeUpdate (INSERT, UPDATE, DELETE)",
                "4. while (filas.next()) para recorrer el ResultSet",
                "5. cerrar ResultSet, Statement y Connection (try-with-resources)"
        };

        System.out.println("Anatomia de la URL JDBC");
        System.out.println("  protocolo : jdbc:mysql://");
        System.out.println("  servidor  : " + host);
        System.out.println("  puerto    : " + puerto);
        System.out.println("  base      : " + baseDatos);
        System.out.println("  URL final : " + url);

        System.out.println("\nLos cinco pasos de JDBC");
        for (paso = 0; paso < pasos.length; paso++) {
            System.out.println("  " + pasos[paso]);
        }

        System.out.println("\nChecklist: MySQL activo, jdbc_teoria.sql ejecutado, Connector/J en el classpath.");
    }
}
