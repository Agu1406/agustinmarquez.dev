package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Mismo contador con synchronized; resultado 2000.
 *
 * SOLUCIÓN: synchronized serializa el incremento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E07_SynchronizedIdea_Resuelto {
    static int contador = 0;
    static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread a;
        Thread b;

        tarea = () -> {
            int paso;
            for (paso = 0; paso < 1000; paso++) {
                synchronized (CERROJO) {
                    contador++;
                }
            }
        };
        a = new Thread(tarea);
        b = new Thread(tarea);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Contador: " + contador);
    }
}
