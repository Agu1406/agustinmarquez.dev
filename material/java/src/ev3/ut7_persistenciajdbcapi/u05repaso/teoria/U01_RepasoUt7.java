package ev3.ut7_persistenciajdbcapi.u05repaso.teoria;

/**
 * OBJETIVO: Repaso UT7: JDBC (URL, recursos), DAO, DTO y contraste BDOO.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class U01_RepasoUt7 {

    public static void main(String[] args) {
        System.out.println("JDBC: Connection, Statement, PreparedStatement, try-with-resources");
        System.out.println("Capas: DAO + DTO + servicio");
        System.out.println("BDOO: objetos nativos vs filas SQL");
        try (java.io.StringReader r = new java.io.StringReader("demo")) {
            System.out.println("Recurso AutoCloseable cerrado al salir del try");
        }
    }
}
