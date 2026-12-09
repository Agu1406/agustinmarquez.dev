package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria;

/**
 * Teoria: condicion de carrera y synchronized.
 *
 * Cuando varios hilos modifican la misma variable sin coordinacion se produce una condicion de
 * carrera: contador++ son tres pasos (leer, sumar, escribir) y se pueden pisar. La palabra
 * clave synchronized garantiza que solo un hilo a la vez ejecuta el bloque. Ejemplo: con 4 hilos y
 * 100000 pasos cada uno, el contador inseguro puede quedar por debajo de 400000 (depende de la
 * maquina) y el seguro siempre llega a 400000.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_Synchronized {

    private static int contadorInseguro = 0;
    private static int contadorSeguro = 0;
    private static final Object CERROJO = new Object();

    private static void incrementarSeguro() {
        synchronized (CERROJO) {
            contadorSeguro++;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread[] hilos;
        int indice;
        Runnable tarea;

        tarea = () -> {
            int paso;

            for (paso = 0; paso < 100000; paso++) {
                contadorInseguro++;
                incrementarSeguro();
            }
        };

        hilos = new Thread[4];
        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice] = new Thread(tarea);
            hilos[indice].start();
        }
        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice].join();
        }

        System.out.println("Inseguro (varia en cada ejecucion): " + contadorInseguro);
        System.out.println("Seguro con synchronized: " + contadorSeguro);
    }
}
