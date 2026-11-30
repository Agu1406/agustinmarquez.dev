package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

import java.util.concurrent.atomic.AtomicInteger;

/**
 * OBJETIVO: Resuelve el contador compartido sin synchronized: tres hilos incrementan 1000 veces
 * un AtomicInteger. Muestra el valor final, que debe ser 3000.
 *
 * SOLUCIÓN: AtomicInteger.incrementAndGet es atomico, por lo que no hay condicion de carrera.
 * Se lanzan tres hilos y se espera a todos con join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_AtomicContador_Resuelto {

    public static void main(String[] args) throws InterruptedException {
        AtomicInteger contador;
        Thread[] hilos;
        int indice;

        contador = new AtomicInteger(0);
        hilos = new Thread[3];

        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice] = new Thread(() -> {
                int paso;

                for (paso = 0; paso < 1000; paso++) {
                    contador.incrementAndGet();
                }
            });
            hilos[indice].start();
        }
        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice].join();
        }

        System.out.println("Contador atomico: " + contador.get());
    }
}
