package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Descompone una URL JDBC y el nombre del driver sin conectar.
 *
 * SOLUCION: Constantes locales y println de cada parte.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E01_UrlYDriver_Resuelto {

    public static void main(String[] args) {
        String host;
        int puerto;
        String base;
        String url;
        host = "localhost";
        puerto = 3306;
        base = "JdbcTeoria";
        url = "jdbc:mysql://" + host + ":" + puerto + "/" + base;
        System.out.println("URL: " + url);
        System.out.println("Driver: com.mysql.cj.jdbc.Driver");
    }
}
