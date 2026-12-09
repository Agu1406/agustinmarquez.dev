package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria;

import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

/**
 * Teoria: productor y consumidor con BlockingQueue.
 *
 * BlockingQueue es una cola segura entre hilos: put espera si esta llena y take espera si esta
 * vacia, asi no hace falta wait ni notify a mano. Ejemplo: un productor envia numeros del 1 al 5 y
 * un valor centinela -1 para avisar del final; el consumidor suma lo que recibe.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_ProductorConsumidor {

    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<Integer> cola;
        Thread productor;
        Thread consumidor;
        int[] suma;

        cola = new ArrayBlockingQueue<>(2);
        suma = new int[1];

        productor = new Thread(() -> {
            int numero;

            try {
                for (numero = 1; numero <= 5; numero++) {
                    cola.put(numero);
                    System.out.println("Produzco " + numero);
                }
                cola.put(-1);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, "Productor");

        consumidor = new Thread(() -> {
            int recibido;

            try {
                recibido = cola.take();
                while (recibido != -1) {
                    suma[0] += recibido;
                    System.out.println("Consumo " + recibido);
                    recibido = cola.take();
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, "Consumidor");

        productor.start();
        consumidor.start();
        productor.join();
        consumidor.join();
        System.out.println("Suma consumida: " + suma[0]);
    }
}
