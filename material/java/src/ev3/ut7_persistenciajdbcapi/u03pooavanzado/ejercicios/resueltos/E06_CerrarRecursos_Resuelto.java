package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

/**
 * OBJETIVO: Dos clases AutoCloseable simulando Connection y PreparedStatement. Usa try-with-resources
 * para ejecutar una consulta y comprobar que close se invoca al salir.
 *
 * SOLUCIÓN: try-with-resources declara conexion y consulta; al cerrar el bloque se llama a close
 * en orden inverso. Los println en close permiten verlo en consola.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_CerrarRecursos_Resuelto {

    static class ConexionSimulada implements AutoCloseable {

        @Override
        public void close() {
            System.out.println("Conexion cerrada");
        }
    }

    static class ConsultaSimulada implements AutoCloseable {

        @Override
        public void close() {
            System.out.println("PreparedStatement cerrado");
        }
    }

    public static void main(String[] args) {
        try (ConexionSimulada conexion = new ConexionSimulada();
                ConsultaSimulada consulta = new ConsultaSimulada()) {
            System.out.println("SQL: SELECT id, nombre FROM alumnos WHERE id = ?");
            System.out.println("Fila leida (simulada): 1, Ana");
        }
        System.out.println("Recursos liberados");
    }
}