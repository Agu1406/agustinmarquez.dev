package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un hilo extendiendo Thread.
 *
 * SOLUCIÓN: Subclass de Thread + start/join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_HiloExtendsThread_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo = new MiHilo();
        hilo.start();
        hilo.join();
    }

    static class MiHilo extends Thread {
        @Override
        public void run() {
            System.out.println("hola desde Thread");
        }
    }
}
