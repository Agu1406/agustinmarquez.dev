package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

/**
 * OBJETIVO: Dado Optional con "Java", obtiene longitud con map u orElse 0 e imprime.
 *
 * SOLUCIÓN: map convierte "Java" a longitud 4; orElse 0 solo actua si vacio. Conceptos: map en
 * Optional (no confundir con stream map); {@code Optional<Integer>} intermedio implicito; orElse
 * tras transformacion.
 * Salida al ejecutar main:
 * 4
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_MapOptionalLength_Resuelto {
    public static void main(String[] args) {
        // Optional.of("Java") contiene valor presente; map operara sobre el String interno.
        Optional<String> nombre = Optional.of("Java");
        // map(String::length) convierte a Integer; orElse(0) solo actua si vacio.
        int len = nombre.map(String::length).orElse(0);
        // Muestra 4: numero de letras de "Java" obtenido via map en Optional.
        System.out.println(len);
    }
}
