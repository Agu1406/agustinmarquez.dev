package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Lanza un hilo que escriba un punto cada 100 ms mientras no sea interrumpido. El
 * principal duerme 450 ms, interrumpe al hilo y espera a que termine mostrando un mensaje.
 *
 * SOLUCIÓN: El hilo repite sleep dentro de un try y sale del bucle al recibir
 * InterruptedException. El principal llama a interrupt y despues a join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_InterrumpirHilo_Resuelto {

    public static void main(String[] args) throws InterruptedException {
        Thread latido;

        latido = new Thread(() -> {
            boolean activo;

            activo = true;
            while (activo) {
                try {
                    System.out.print(".");
                    Thread.sleep(100);
                } catch (InterruptedException e) {
                    activo = false;
                }
            }
            System.out.println("\nLatido detenido");
        });

        latido.start();
        Thread.sleep(450);
        latido.interrupt();
        latido.join();
        System.out.println("Principal: fin");
    }
}
