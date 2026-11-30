package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Espera a un hilo con join.
 *
 * SOLUCIÓN: start + join + mensaje final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_JoinBasico_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread trabajo = new Thread(() -> System.out.println("trabajo"));
        trabajo.start();
        trabajo.join();
        System.out.println("main continua");
    }
}
