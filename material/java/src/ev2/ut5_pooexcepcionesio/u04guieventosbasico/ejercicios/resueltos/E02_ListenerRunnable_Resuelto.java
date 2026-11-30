package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Usa Runnable como listener de un temporizador simulado.
 *
 * SOLUCION: programarTarea ejecuta el Runnable tras un mensaje.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E02_ListenerRunnable_Resuelto {
    static class TemporizadorConsola {
        void programarTarea(Runnable tarea) {
            System.out.println("Temporizador: tarea programada");
            tarea.run();
        }
    }
    public static void main(String[] args) {
        TemporizadorConsola temporizador;
        temporizador = new TemporizadorConsola();
        temporizador.programarTarea(() -> System.out.println("Runnable: tiempo cumplido"));
    }
}
