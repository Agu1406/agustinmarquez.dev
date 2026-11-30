package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Demuestra try-with-resources con AutoCloseable simulando Connection.
 *
 * SOLUCION: close() al salir del try.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E02_TryWithResources_Resuelto {
    static class ConexionFake implements AutoCloseable {
        @Override
        public void close() {
            System.out.println("Connection.close() llamado");
        }
    }
    public static void main(String[] args) {
        try (ConexionFake conexion = new ConexionFake()) {
            System.out.println("Usando conexion");
        }
    }
}
