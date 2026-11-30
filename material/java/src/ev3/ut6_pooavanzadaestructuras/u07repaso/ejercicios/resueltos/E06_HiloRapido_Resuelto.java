package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Thread start/join.
 *
 * SOLUCIÓN: Hilo basico
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E06_HiloRapido_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread h = new Thread(() -> System.out.println("OK"));
        h.start();
        h.join();
    }
}
