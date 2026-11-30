package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra INSERT con marcadores ? y valores aparte (sin ejecutar).
 *
 * SOLUCION: println del SQL y de setString/setInt.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E04_InsertBasico_Resuelto {

    public static void main(String[] args) {
        String sql;
        sql = "INSERT INTO libros (titulo, autor, precio) VALUES (?, ?, ?)";
        System.out.println("SQL: " + sql);
        System.out.println("setString(1, Nuevo titulo);");
        System.out.println("setString(2, Autor);");
        System.out.println("setDouble(3, 19.95);");
    }
}
