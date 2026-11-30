package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria;

import java.util.concurrent.Callable;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Teoria: AtomicInteger y ExecutorService.
 *
 * AtomicInteger ofrece operaciones atomicas (incrementAndGet) sin bloquear con synchronized.
 * ExecutorService gestiona un grupo de hilos reutilizables: se le envian tareas con submit o
 * execute, se llama a shutdown y se espera con awaitTermination. Callable es como Runnable pero
 * devuelve un valor que se recoge con Future.get.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_AtomicYExecutor {

    public static void main(String[] args) throws InterruptedException, ExecutionException {
        ExecutorService piscina;
        AtomicInteger tareasHechas;
        Callable<Integer> cuadrado;
        Future<Integer> resultado;
        int indice;

        piscina = Executors.newFixedThreadPool(3);
        tareasHechas = new AtomicInteger(0);

        for (indice = 0; indice < 10; indice++) {
            piscina.execute(() -> tareasHechas.incrementAndGet());
        }

        cuadrado = () -> 12 * 12;
        resultado = piscina.submit(cuadrado);
        System.out.println("Resultado del Callable: " + resultado.get());

        piscina.shutdown();
        piscina.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("Tareas Runnable completadas: " + tareasHechas.get());
    }
}
