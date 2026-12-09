package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria;

/**
 * Teoria: esperar con sleep y join.
 *
 * Thread.sleep pausa el hilo actual unos milisegundos y obliga a tratar InterruptedException.
 * join hace que un hilo espere a que otro termine. Ejemplo: un hilo hace una cuenta atras con
 * pausas mientras el principal espera antes de continuar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_JoinYSleep {

    public static void main(String[] args) throws InterruptedException {
        Thread cuentaAtras;

        cuentaAtras = new Thread(() -> {
            int segundo;

            try {
                for (segundo = 3; segundo >= 1; segundo--) {
                    System.out.println("Faltan " + segundo);
                    Thread.sleep(300);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, "CuentaAtras");

        System.out.println("Principal: lanzo la cuenta atras");
        cuentaAtras.start();
        cuentaAtras.join();
        System.out.println("Principal: despegue");
    }
}
