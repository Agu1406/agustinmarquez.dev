package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Convierte todos los nombres a mayusculas con stream e imprime la nueva lista.
 *
 * SOLUCIÓN: Transforma [ana,bob,cara] a mayusculas funcionalmente e imprime. Conceptos: map con
 * method reference; Lista fuente inmutable intacta; collect materializa transformacion.
 * Salida al ejecutar main:
 * [ANA, BOB, CARA]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_MapUpperAll_Resuelto {
    public static void main(String[] args) {
        // Tres nombres en minusculas; map toUpperCase los transformara todos.
        List<String> nombres = List.of("ana", "bob", "cara");
        // map(String::toUpperCase) aplica transformacion uniforme a cada elemento del stream.
        List<String> upper = nombres.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra en consola la lista resultante completa para contrastar con la salida esperada.
        System.out.println(upper);
    }
}
