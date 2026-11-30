package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Hilo que hace Sleep 500 ms entre mensajes.
 *
 * SOLUCIÓN: sleep pausa sin bloquear otros hilos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E05_SleepIdea_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo;

        hilo = new Thread(() -> {
            try {
                System.out.println("A");
                Thread.sleep(500);
                System.out.println("B");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        hilo.start();
        hilo.join();
    }
}
