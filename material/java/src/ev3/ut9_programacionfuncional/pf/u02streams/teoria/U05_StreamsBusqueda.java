package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/**
 * Teoria: busqueda y matching (PDF diapos 24-25).
 *
 * Que son: operaciones terminales que preguntan algo sobre el stream sin construir
 * necesariamente una lista nueva.
 * - {@code findFirst} y {@code findAny}: devuelven un Optional con un elemento.
 * - {@code anyMatch}: existe al menos uno que cumpla?
 * - {@code allMatch}: cumplen todos?
 * - {@code noneMatch}: no cumple ninguno?
 *
 * Por que usarlas: evitas recorrer a mano con break y banderas booleanas. El stream
 * expresa la pregunta directamente.
 *
 * Optional en findFirst: puede no haber ninguna coincidencia. Optional evita null y obliga
 * a pensar en el caso vacio (orElse, etc.).
 *
 * Short-circuit: anyMatch, allMatch y noneMatch pueden parar antes de recorrer todo si ya
 * conocen la respuesta, ventaja sobre un for que a veces recorre de mas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_StreamsBusqueda {

    public static void main(String[] args) {
        Random generador;
        List<Integer> muestra;
        Optional<Integer> primero;
        boolean alguno;
        boolean todosNegativos;
        boolean ningunoNegativo;

        generador = new Random(0);
        muestra = Stream.generate(() -> generador.nextInt(10))
                .limit(20)
                .collect(Collectors.toList());

        System.out.println("Muestra: " + muestra);

        primero = muestra.stream()
                .filter(numero -> numero > 5)
                .findFirst();
        System.out.println("findFirst > 5: " + primero);

        alguno = muestra.stream().anyMatch(numero -> numero > 5);
        todosNegativos = muestra.stream().allMatch(numero -> numero < 0);
        ningunoNegativo = muestra.stream().noneMatch(numero -> numero < 0);

        System.out.println("anyMatch > 5: " + alguno);
        System.out.println("allMatch < 0: " + todosNegativos);
        System.out.println("noneMatch < 0: " + ningunoNegativo);
    }
}
