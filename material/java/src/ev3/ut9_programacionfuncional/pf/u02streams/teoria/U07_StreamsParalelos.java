package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.List;

/**
 * Teoria: parallelStream (puente con UT6).
 *
 * Que es: un stream que puede procesar trozos de datos en paralelo con el ForkJoinPool
 * interno de Java. La API es casi identica a {@code stream()}.
 *
 * Por que se usa: para acelerar operaciones pesadas sobre colecciones grandes cuando map
 * y reduce son puros (sin efectos secundarios) y asociativos.
 *
 * Ventaja teorica: mejor uso de varios nucleos sin escribir Threads a mano.
 *
 * Limitaciones importantes:
 * - En listas pequenas el coste de coordinar hilos puede hacerlo mas lento.
 * - Si map o reduce mutan estado compartido, hay condiciones de carrera.
 * - El orden puede no ser determinista si dependes de efectos secundarios.
 *
 * Ejemplo: la misma suma de cuadrados en secuencial y en paralelo; el resultado debe coincidir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U07_StreamsParalelos {

    public static void main(String[] args) {
        List<Integer> numeros;
        int sumaSecuencial;
        int sumaParalela;

        numeros = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        sumaSecuencial = numeros.stream()
                .map(numero -> numero * numero)
                .reduce(0, Integer::sum);

        sumaParalela = numeros.parallelStream()
                .map(numero -> numero * numero)
                .reduce(0, Integer::sum);

        System.out.println("Secuencial: " + sumaSecuencial);
        System.out.println("Paralelo:   " + sumaParalela);
    }
}
