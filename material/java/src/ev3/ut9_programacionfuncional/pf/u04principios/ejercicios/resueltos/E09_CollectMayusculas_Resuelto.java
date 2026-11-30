package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Convierte tags a mayusculas funcionalmente e imprime la nueva lista.
 *
 * SOLUCIÓN: Produce e imprime [JAVA, PF] sin alterar tags. Conceptos: Pipeline transformacional;
 * Nueva coleccion resultado; Estilo declarativo.
 * Salida al ejecutar main:
 * [JAVA, PF]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_CollectMayusculas_Resuelto {
    public static void main(String[] args) {
        // Dos tags en minusculas; fuente inmutable para pipeline de mayusculas.
        List<String> tags = List.of("java", "pf");
        // map toUpperCase + collect genera nueva lista up sin tocar tags.
        List<String> up = tags.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(up);
    }
}
