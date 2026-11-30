package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// mutable
import java.util.ArrayList;
// List.of
import java.util.List;

/**
 * OBJETIVO: removeIf elimina palabras que empiezan por m (ignore case). removeIf lambda. Origen:
 * sesion1 ej.7.
 *
 * SOLUCIÓN: removeIf elimina palabras que empiezan por m (ignore case).
 * Salida al ejecutar main:
 * [pear, kiwi]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E22_UniRemoveIfEmpiezaPorM_Resuelto {
    public static void main(String[] args) {
        // lista
        java.util.ArrayList<String> words = new java.util.ArrayList<>(java.util.List.of("melon", "pear", "mango", "kiwi"));
        // removeIf
        words.removeIf(s -> s.toLowerCase().startsWith("m"));
        // salida
        System.out.println(words);
    }
}
