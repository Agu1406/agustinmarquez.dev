package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

/**
 * OBJETIVO: Un hilo productor envia los numeros del 1 al 5 a una BlockingQueue de capacidad 2 y
 * despues el valor -1 como fin. Un hilo consumidor suma lo recibido hasta leer -1.
 *
 * SOLUCIÓN: put bloquea si la cola esta llena y take bloquea si esta vacia. El centinela -1
 * corta el bucle del consumidor. La suma debe ser 15.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_ProductorConsumidorCola_Resuelto {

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
                }
                cola.put(-1);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        consumidor = new Thread(() -> {
            int recibido;

            try {
                recibido = cola.take();
                while (recibido != -1) {
                    suma[0] += recibido;
                    recibido = cola.take();
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        productor.start();
        consumidor.start();
        productor.join();
        consumidor.join();
        System.out.println("Suma: " + suma[0]);
    }
}
