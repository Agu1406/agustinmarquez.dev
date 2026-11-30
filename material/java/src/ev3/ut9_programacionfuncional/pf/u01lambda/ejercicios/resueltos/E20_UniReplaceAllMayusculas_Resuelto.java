package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// mutable
import java.util.ArrayList;
// List.of
import java.util.List;

/**
 * OBJETIVO: replaceAll con lambda en ArrayList. Pasar palabras a mayusculas. Origen: sesion1 ej.2.
 *
 * SOLUCIÓN: replaceAll con lambda en ArrayList.
 * Salida al ejecutar main:
 * [JAVA, LAMBDA, EXPRESSION]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_UniReplaceAllMayusculas_Resuelto {
    public static void main(String[] args) {
        // lista
        java.util.ArrayList<String> words = new java.util.ArrayList<>(java.util.List.of("java", "lambda", "expression"));
        // replaceAll
        words.replaceAll(s -> s.toUpperCase());
        // salida
        System.out.println(words);
    }
}
