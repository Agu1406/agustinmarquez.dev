package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

import java.util.function.Supplier;

/**
 * OBJETIVO: Haz que el contenedor cree el bean la primera vez que se pide y reutilice la misma instancia despues. Comprueba con == y con un contador de instancias creadas.
 *
 * SOLUCIÓN: El contenedor guarda la fabrica (Supplier) y, tras la primera creacion, guarda la instancia. Tres peticiones dan el mismo objeto y el contador se queda en 1.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_BeanSingleton_Resuelto {
    static class Conexion {
        static int creadas = 0;

        Conexion() {
            creadas++;
        }
    }

    static class ContenedorSingleton {
        private final Supplier<Conexion> fabrica;
        private Conexion instancia;

        ContenedorSingleton(Supplier<Conexion> fabrica) {
            this.fabrica = fabrica;
        }

        Conexion obtener() {
            if (instancia == null) {
                instancia = fabrica.get();
            }
            return instancia;
        }
    }

    public static void main(String[] args) {
        ContenedorSingleton contenedor;
        Conexion primera;
        Conexion segunda;
        Conexion tercera;

        contenedor = new ContenedorSingleton(Conexion::new);
        primera = contenedor.obtener();
        segunda = contenedor.obtener();
        tercera = contenedor.obtener();

        System.out.println("Primera == segunda: " + (primera == segunda));
        System.out.println("Segunda == tercera: " + (segunda == tercera));
        System.out.println("Instancias creadas: " + Conexion.creadas);
    }
}
