package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Convierte cada palabra de la lista en su longitud (entero) usando stream, map y
 * collect. Imprime la lista de longitudes.
 *
 * SOLUCIÓN: Toma tres palabras, obtiene la longitud de cada una con map(String::length) y recolecta
 * en una nueva {@code List<Integer>} que imprime. Conceptos: Stream intermedio map; Referencia a
 * metodo String::length; Terminal collect toList.
 * Salida al ejecutar main:
 * [3, 12, 2]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_MapFunctionLongitudes_Resuelto {
    public static void main(String[] args) {
        // Lista inmutable de tres palabras; el stream las transformara sin modificar la fuente.
        List<String> palabras = List.of("sol", "programacion", "pf");
        // map(String::length) convierte cada String en su numero de caracteres (Integer).
        List<Integer> longitudes = palabras.stream().map(String::length).collect(Collectors.toList());
        // Muestra [3, 12, 2]: longitud de sol, programacion y pf respectivamente.
        System.out.println(longitudes);
    }
}
