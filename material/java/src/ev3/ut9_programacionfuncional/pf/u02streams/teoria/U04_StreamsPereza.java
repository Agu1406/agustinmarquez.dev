package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.List;
import java.util.stream.Stream;

/**
 * Teoria: evaluacion perezosa o lazy (PDF diapos 20).
 *
 * Que es la pereza en streams: las operaciones intermedias (filter, map, peek) no
 * recorren datos al definirlas. Solo cuando llamas a una operacion terminal (count,
 * collect, forEach) Java ejecuta el pipeline completo.
 *
 * Por que existe: permite fusionar pasos y evitar trabajo innecesario. Si buscas el
 * primer elemento que cumple una condicion, no hace falta procesar el resto de la lista
 * (short-circuit).
 *
 * Frente al enfoque tradicional: en un for cada linea se ejecuta en el momento en que se
 * escribe. En un stream puedes creer que filter ya corrio cuando aun no ha pasado nada.
 * Recuerda: sin terminal, no hay recorrido.
 *
 * peek: operacion intermedia de depuracion. Observa los elementos cuando el stream se
 * ejecuta de verdad, es decir, al llegar la terminal.
 *
 * Ejemplo: se construye filter mas peek y los mensajes de peek solo aparecen al llamar a count().
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_StreamsPereza {

    public static void main(String[] args) {
        List<String> nombres;
        Stream<String> pipeline;
        long total;

        nombres = List.of("Ana", "Bob", "Carlos", "Diana");

        System.out.println("Cadena perezosa (sin terminal aun no ejecuta efectos):");
        pipeline = nombres.stream()
                .peek(nombre -> System.out.println("  peek: " + nombre))
                .filter(nombre -> nombre.length() > 3);

        System.out.println("Llamando a la terminal count...");
        total = pipeline.count();
        System.out.println("count = " + total);
    }
}
