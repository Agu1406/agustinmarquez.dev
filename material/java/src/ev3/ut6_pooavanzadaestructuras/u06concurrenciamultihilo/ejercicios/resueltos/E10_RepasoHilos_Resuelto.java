package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Runnable, start, join y mensaje final.
 *
 * SOLUCIÓN: Mini repaso del bloque basico.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E10_RepasoHilos_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo;

        hilo = new Thread(() -> System.out.println("Repaso OK"));
        hilo.start();
        hilo.join();
        System.out.println("Fin");
    }
}
