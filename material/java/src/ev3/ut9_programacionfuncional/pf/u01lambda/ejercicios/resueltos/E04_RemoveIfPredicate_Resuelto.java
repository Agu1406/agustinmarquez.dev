package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// ArrayList importada porque removeIf y sort modifican la lista original, no una copia.
import java.util.ArrayList;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Elimina de palabras todas las cadenas que empiecen por "x" (sin distinguir mayusculas).
 * Usa removeIf con lambda e imprime lo que queda.
 *
 * SOLUCIÓN: Parte de cuatro palabras, elimina las que empiezan por x (case insensitive) con
 * removeIf y muestra la lista reducida. Conceptos: {@code Predicate<String>} como lambda; removeIf
 * modifica la lista in-place; toLowerCase y startsWith para comparacion flexible.
 * Salida al ejecutar main:
 * [casa, sol]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_RemoveIfPredicate_Resuelto {
    public static void main(String[] args) {
        // Cuatro palabras de prueba; algunas empiezan por x en distintas capitalizaciones.
        List<String> palabras = new ArrayList<>(List.of("xilofono", "casa", "Xeno", "sol"));
        // removeIf con Predicate lambda elimina in-place las cadenas cuyo prefijo es x (ignore case).
        palabras.removeIf(texto -> texto.toLowerCase().startsWith("x"));
        // Imprime la lista tras removeIf; solo deben quedar elementos que no empiezan por x.
        System.out.println(palabras);
    }
}
