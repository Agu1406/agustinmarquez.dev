package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// mutable
import java.util.ArrayList;
// List.of
import java.util.List;

/**
 * OBJETIVO: Anadir ! al final de cada palabra. replaceAll con lambda. Origen: sesion1 ej.6.
 *
 * SOLUCIÓN: Anadir ! al final de cada palabra.
 * Salida al ejecutar main:
 * [sun!, moon!, earth!]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E21_UniReplaceAllExclamacion_Resuelto {
    public static void main(String[] args) {
        // lista
        java.util.ArrayList<String> words = new java.util.ArrayList<>(java.util.List.of("sun", "moon", "earth"));
        // anade exclamacion
        words.replaceAll(s -> s + "!");
        // salida
        System.out.println(words);
    }
}
