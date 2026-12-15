package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria.U01_HiloThread;

/**
 * Teoria: crear un hilo heredando de Thread.
 *
 * Un hilo es un flujo de ejecucion independiente dentro del mismo programa. La forma mas
 * directa es extender Thread y sobrescribir run. Se arranca con start (nunca con run, que
 * ejecutaria en el hilo principal). El orden de salida entre hilos no esta garantizado, por eso
 * se usa join para esperar al final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) throws InterruptedException {
        HiloSaludo hiloUno, hiloDos;

        hiloUno = new HiloSaludo("Hilo-A", "hola");
        hiloDos = new HiloSaludo("Hilo-B", "adios");

        System.out.println("Hilo actual: " + Thread.currentThread().getName());
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();
        System.out.println("\nLos dos hilos han terminado.");
    }
}
