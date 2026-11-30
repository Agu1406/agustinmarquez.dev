package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: El hilo principal delega trabajo pesado a otro hilo con Runnable.
 *
 * SOLUCION: Thread + join para esperar sin bloquear la UI (simulado).

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E07_SinBloquearHilo_Resuelto {
    static class TrabajoFondo implements Runnable {
        @Override
        public void run() {
            System.out.println("Hilo fondo: procesando...");
        }
    }
    public static void main(String[] args) {
        Thread hilo;
        hilo = new Thread(new TrabajoFondo());
        System.out.println("UI: sigue respondiendo");
        hilo.start();
        try {
            hilo.join();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        System.out.println("UI: trabajo terminado");
    }
}
