package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.pendientes;


/**
 * OBJETIVO: Dos hilos incrementan 1000 veces un contador compartido. Protege el incremento para
 * que el resultado final sea siempre 2000 y muestralo tras esperar a ambos hilos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E01_ContadorHilos_Pendiente {
    static int contador = 0;
    static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        // TODO: Runnable con 1000 incrementos synchronized
        // TODO: dos Thread, start, join, imprimir 2000
    }
}
