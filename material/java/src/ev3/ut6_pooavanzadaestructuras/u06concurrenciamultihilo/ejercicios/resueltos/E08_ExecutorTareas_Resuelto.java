package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * OBJETIVO: Crea un ExecutorService con 3 hilos y envia 10 tareas que incrementen un
 * AtomicInteger. Cierra el pool, espera a que termine y muestra cuantas tareas se completaron.
 *
 * SOLUCIÓN: Executors.newFixedThreadPool(3) y execute por cada tarea. Despues shutdown y
 * awaitTermination garantizan que todas han terminado antes de leer el contador.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ExecutorTareas_Resuelto {

    public static void main(String[] args) throws InterruptedException {
        ExecutorService piscina;
        AtomicInteger completadas;
        int indice;

        piscina = Executors.newFixedThreadPool(3);
        completadas = new AtomicInteger(0);

        for (indice = 0; indice < 10; indice++) {
            piscina.execute(() -> completadas.incrementAndGet());
        }

        piscina.shutdown();
        piscina.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("Tareas completadas: " + completadas.get());
    }
}
