package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors.joining concatena strings del stream con un delimitador, sin StringBuilder manual.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Une las tres palabras con guion como separador e imprime la cadena (ej. uno-dos-tres).
 *
 * SOLUCIÓN: Recolecta palabras en "uno-dos-tres" con joining("-") e imprime. Conceptos:
 * Collectors.joining delimitador; Terminal que devuelve String, no List; Sin StringBuilder manual.
 * Salida al ejecutar main:
 * uno-dos-tres
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_JoiningGuiones_Resuelto {
    public static void main(String[] args) {
        // Fuente de tres strings que joining unira en una sola cadena con guiones.
        List<String> palabras = List.of("uno", "dos", "tres");
        // Collectors.joining("-") concatena con delimitador sin bucle ni StringBuilder.
        String texto = palabras.stream().collect(Collectors.joining("-"));
        // Muestra uno-dos-tres: resultado del joining sobre las tres palabras.
        System.out.println(texto);
    }
}
