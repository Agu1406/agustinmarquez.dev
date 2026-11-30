/**
 * OBJETIVO: try-with-resources con AutoCloseable simulado.
 *
 * SOLUCION: Cierra conexion y consulta.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

public class E06_CerrarRecursos_Resuelto {
    static class ConexionSimulada implements AutoCloseable {
        public void close() { System.out.println("Conexion cerrada"); }
    }
    static class ConsultaSimulada implements AutoCloseable {
        public void close() { System.out.println("PreparedStatement cerrado"); }
    }
    public static void main(String[] args) {
        try (ConexionSimulada c = new ConexionSimulada();
                ConsultaSimulada q = new ConsultaSimulada()) {
            System.out.println("SQL: SELECT id, nombre FROM alumnos WHERE id = ?");
        }
        System.out.println("Recursos liberados");
    }
}
