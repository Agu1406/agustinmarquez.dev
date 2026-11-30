package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

/**
 * OBJETIVO: Si la palabra tiene mas de 3 letras devuelvela; si no, imprime "corta" usando filter y
 * orElse.
 *
 * SOLUCIÓN: "sol" (3 letras) no pasa filter > 3; orElse devuelve "corta" e imprime. Conceptos:
 * filter convierte presente en empty si falla; Composicion filter + orElse; Sin if explicito sobre
 * isPresent.
 * Salida al ejecutar main:
 * corta
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_FilterOptional_Resuelto {
    public static void main(String[] args) {
        // "sol" tiene 3 letras; no pasara filter que exige longitud > 3.
        Optional<String> palabra = Optional.of("sol");
        // filter descarta valor presente que no cumple; orElse devuelve "corta".
        String textoResultado = palabra.filter(texto -> texto.length() > 3).orElse("corta");
        // Muestra "corta" porque "sol" no supera tres caracteres y el filter descarto el valor.
        System.out.println(textoResultado);
    }
}
