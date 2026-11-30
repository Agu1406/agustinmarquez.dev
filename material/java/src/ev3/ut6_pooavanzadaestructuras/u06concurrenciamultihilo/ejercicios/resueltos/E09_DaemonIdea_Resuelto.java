package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Hilo daemon que imprime en bucle; main corto termina la JVM.
 *
 * SOLUCIÓN: setDaemon(true) no impide salir del main.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E09_DaemonIdea_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread daemon;

        daemon = new Thread(() -> {
            while (true) {
                try {
                    Thread.sleep(200);
                } catch (InterruptedException e) {
                    break;
                }
            }
        });
        daemon.setDaemon(true);
        daemon.start();
        System.out.println("Main termina (daemon no bloquea)");
    }
}
