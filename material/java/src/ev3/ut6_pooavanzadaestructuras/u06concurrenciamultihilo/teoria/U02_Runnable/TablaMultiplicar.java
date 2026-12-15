package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria.U02_Runnable;

/**
 * Tarea Runnable que imprime la tabla de un numero.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class TablaMultiplicar implements Runnable {
    private final int numero;

    TablaMultiplicar(int numero) {
        this.numero = numero;
    }

    @Override
    public void run() {
        int factor;

        for (factor = 1; factor <= 3; factor++) {
            System.out.println(Thread.currentThread().getName() + ": " + numero + " x " + factor + " = " + (numero * factor));
        }
    }
}
