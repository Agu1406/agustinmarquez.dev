package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un Thread con Runnable que imprima su nombre y arrancalo con start.
 *
 * SOLUCIÓN: start() lanza hilo nuevo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E01_CrearThread_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Hilo: " + Thread.currentThread().getName());
        hilo = new Thread(tarea);
        hilo.start();
        hilo.join();
    }
}
