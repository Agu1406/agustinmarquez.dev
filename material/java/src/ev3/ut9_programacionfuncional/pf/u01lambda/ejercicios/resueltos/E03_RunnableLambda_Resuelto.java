package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;



/**
 * OBJETIVO: Crea un Thread cuya tarea (Runnable lambda) imprima "Hola desde lambda". Arranca el
 * hilo, espera con join e imprime el mensaje desde el hilo secundario.
 *
 * SOLUCIÓN: Define un hilo con lambda que imprime un mensaje, lo arranca, espera con join dentro de
 * try/catch y restaura el flag de interrupcion si ocurre error. Conceptos: SAM Runnable: run() sin
 * argumentos; Thread + lambda en lugar de clase anonima verbosa; join para sincronizar hilo
 * principal con secundario.
 * Salida al ejecutar main:
 * Hola desde lambda
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_RunnableLambda_Resuelto {
    public static void main(String[] args) {
        // Thread recibe Runnable lambda: tarea sin parametros que se ejecuta en hilo nuevo.
        Thread hilo = new Thread(() -> System.out.println("Hola desde lambda"));
        // start() lanza el hilo; el metodo run (lambda) se ejecuta en paralelo al main.
        hilo.start();
        // join puede lanzar InterruptedException; try/catch evita que el main termine sin esperar.
        try {
            // join bloquea el hilo principal hasta que la lambda del hilo secundario acaba.
            hilo.join();
        // Si otro hilo interrumpe join, capturamos la excepcion en lugar de ignorarla.
        } catch (InterruptedException e) {
            // interrupt() deja constancia de la interrupcion para quien consulte el hilo.
            Thread.currentThread().interrupt();
        // Cierre del bloque try/catch que envuelve la espera al hilo secundario.
        }
    }
}
