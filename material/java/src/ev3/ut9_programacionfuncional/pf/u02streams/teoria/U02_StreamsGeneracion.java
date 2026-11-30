package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.Arrays;
import java.util.stream.Stream;

/**
 * Teoria: crear streams (PDF diapos 19).
 *
 * Que es la fuente de un stream: cualquier origen de datos del que obtienes un
 * {@code Stream}. Una coleccion ({@code list.stream()}), valores sueltos
 * ({@code Stream.of}), un array ({@code Arrays.stream}) o secuencias generadas
 * ({@code iterate}, {@code generate}).
 *
 * Por que importa: antes de filter o map necesitas abrir el pipeline. Elegir la fuente
 * correcta evita convertir todo a una List intermedia.
 *
 * Tipos principales:
 * - {@code Stream.of}: cantidad finita y conocida de elementos.
 * - {@code Arrays.stream}: partir de un array primitivo o de objetos.
 * - {@code Stream.iterate}: secuencia por regla (n, n+1, n+2); suele ir con limit.
 * - {@code Stream.generate}: valores producidos bajo demanda (aleatorios, ids); siempre con limit.
 *
 * Frente al enfoque tradicional: un for con contador manual para generar numeros o
 * aleatorios se sustituye por iterate o generate mas limit, que es mas declarativo.
 *
 * Cuidado: iterate y generate sin limit son infinitos. Hay que cerrar con limit o con una
 * operacion terminal que pare (findFirst, etc.).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_StreamsGeneracion {

    public static void main(String[] args) {
        Stream<Integer> deValores;
        int[] numeros;

        deValores = Stream.of(1, 2, 3, 4, 5);
        numeros = new int[] {1, 2, 3, 4, 5};

        System.out.print("Stream.of: ");
        deValores.forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Arrays.stream: ");
        Arrays.stream(numeros).forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Stream.iterate (5 numeros): ");
        Stream.iterate(1, numero -> numero + 1).limit(5).forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Stream.generate (3 aleatorios): ");
        Stream.generate(Math::random).limit(3).forEach(valor -> System.out.printf("%.3f ", valor));
        System.out.println();
    }
}
