package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Compara run() (sincrono) y start() (nuevo hilo) imprimiendo el nombre del hilo.
 *
 * SOLUCIÓN: run no crea hilo; start si.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E03_StartVsRun_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Nombre: " + Thread.currentThread().getName());
        System.out.println("Llamando run en main:");
        tarea.run();
        hilo = new Thread(tarea);
        System.out.println("Llamando start:");
        hilo.start();
        hilo.join();
    }
}
