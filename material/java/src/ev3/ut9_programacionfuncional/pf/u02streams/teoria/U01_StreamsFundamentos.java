package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Teoria: imperativo frente a Stream API (PDF diapos 16-18).
 *
 * Que es un Stream: una secuencia de elementos sobre la que encadenas operaciones
 * (filtrar, transformar, ordenar) sin escribir bucles explicitos. No almacena datos como
 * una List: es un pipeline que recorre la fuente bajo demanda.
 *
 * Por que se usa: para expresar transformaciones sobre colecciones de forma declarativa.
 * Dices QUE quieres (nombres con J, ordenados, en mayusculas) en lugar de COMO paso a
 * paso (for, if, otra lista, otro for).
 *
 * Ventajas frente al enfoque tradicional:
 * - Menos listas temporales y menos indices manuales.
 * - Cada operacion tiene nombre (filter, map, sorted) y el codigo se lee como una frase.
 * - Facilita reutilizar patrones y reducir errores de limites en bucles.
 * - Es la base del paralelismo ({@code parallelStream}) y de las operaciones agregadas del BOE.
 *
 * Limitaciones: curva de aprendizaje, depuracion menos lineal que un for y, si el
 * pipeline se complica, puede ser peor que un bucle claro. La fuente inmutable no se
 * modifica: el resultado suele ser otra coleccion.
 *
 * Ejemplo: el mismo ejercicio del PDF (nombres con J) en version imperativa y con
 * {@code filter, sorted, map, collect}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_StreamsFundamentos {

    public static void main(String[] args) {
        List<String> nombres;

        nombres = List.of("Alice", "Bob", "John", "Jane");

        System.out.println("--- Imperativo ---");
        System.out.println(filtrarImperativo(nombres));

        System.out.println("--- Stream ---");
        System.out.println(filtrarConStream(nombres));
    }

    private static List<String> filtrarImperativo(List<String> nombres) {
        List<String> nombresFiltrados;
        List<String> listaResultado;

        nombresFiltrados = new ArrayList<>();
        listaResultado = new ArrayList<>();

        for (String nombre : nombres) {
            if (nombre.startsWith("J")) {
                nombresFiltrados.add(nombre);
            }
        }
        Collections.sort(nombresFiltrados);
        for (String nombreFiltrado : nombresFiltrados) {
            listaResultado.add(nombreFiltrado.toUpperCase());
        }
        return listaResultado;
    }

    private static List<String> filtrarConStream(List<String> nombres) {
        return nombres.stream()
                .filter(nombre -> nombre.startsWith("J"))
                .sorted()
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
