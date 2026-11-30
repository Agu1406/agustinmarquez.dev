package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria;

/**
 * OBJETIVO: Crear un hilo con Runnable y esperar con join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Concurrencia {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo = new Thread(() -> System.out.println("Hilo secundario"));
        hilo.start();
        hilo.join();
        System.out.println("Main tras join");
    }
}
