package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Dos hilos que cuentan y join en main antes del mensaje final.
 *
 * SOLUCIÓN: join espera fin del hilo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E04_JoinBasico_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread uno;
        Thread dos;

        uno = new Thread(() -> System.out.println("Uno"));
        dos = new Thread(() -> System.out.println("Dos"));
        uno.start();
        dos.start();
        uno.join();
        dos.join();
        System.out.println("Fin main");
    }
}
