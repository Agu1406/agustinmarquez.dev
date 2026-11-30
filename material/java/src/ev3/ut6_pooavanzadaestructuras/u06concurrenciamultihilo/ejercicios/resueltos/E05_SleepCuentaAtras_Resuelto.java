package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Un hilo debe hacer una cuenta atras de 5 a 1 con una pausa de 400 ms entre numeros.
 * El principal espera a que acabe y despues escribe Despegue.
 *
 * SOLUCIÓN: Dentro del run se usa Thread.sleep en un bucle descendente, capturando
 * InterruptedException y restaurando la interrupcion. El principal usa join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_SleepCuentaAtras_Resuelto {

    public static void main(String[] args) throws InterruptedException {
        Thread cuentaAtras;

        cuentaAtras = new Thread(() -> {
            int segundo;

            try {
                for (segundo = 5; segundo >= 1; segundo--) {
                    System.out.println(segundo);
                    Thread.sleep(400);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        cuentaAtras.start();
        cuentaAtras.join();
        System.out.println("Despegue");
    }
}
