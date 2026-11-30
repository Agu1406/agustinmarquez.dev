package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria;

/**
 * Teoria: orden de cierre de recursos y try-with-resources (RA9). Demo sin base de datos con
 * recursos simulados.
 *
 * Objetivo: entender por que Connection, Statement y ResultSet se declaran en el parentesis del
 * try y en que orden se cierran.
 *
 * Cualquier clase que implemente AutoCloseable puede ir en try-with-resources. Java cierra los
 * recursos automaticamente al salir del bloque, tanto si todo va bien como si hay excepcion, y lo
 * hace en orden inverso al de apertura: primero el ResultSet, despues el Statement y al final la
 * Connection.
 *
 * Sin try-with-resources habria que escribir un finally con tres close anidados, cada uno dentro
 * de su propio try, para no perder ninguno si el primero falla.
 *
 * El demo define una clase interna Recurso que imprime al abrirse y al cerrarse. Se simula el
 * patron completo de JDBC, un fallo a mitad de camino y se comprueba que el cierre ocurre
 * igualmente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U08_CierreDeRecursos {

    static class Recurso implements AutoCloseable {
        private final String nombre;

        Recurso(String nombre) {
            this.nombre = nombre;
            System.out.println("  abre " + nombre);
        }

        @Override
        public void close() {
            System.out.println("  cierra " + nombre);
        }
    }

    public static void main(String[] args) {
        System.out.println("1) FLUJO NORMAL");
        flujoNormal();
        System.out.println("\n2) FALLO A MITAD DE CAMINO");
        flujoConFallo();
    }

    private static void flujoNormal() {
        try (Recurso conexion = new Recurso("Connection");
             Recurso sentencia = new Recurso("Statement");
             Recurso filas = new Recurso("ResultSet")) {
            System.out.println("  usa los tres recursos");
        }
    }

    private static void flujoConFallo() {
        try (Recurso conexion = new Recurso("Connection");
             Recurso sentencia = new Recurso("Statement")) {
            System.out.println("  ejecuta la consulta");
            throw new IllegalStateException("fallo simulado de SQL");
        } catch (IllegalStateException e) {
            System.out.println("  capturado: " + e.getMessage());
        }
    }
}
