package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// Function String a Integer
import java.util.function.Function;

/**
 * OBJETIVO: String::length como {@code Function<String,Integer>}. Ambas formas; apply a dos
 * cadenas. Origen: TPP Hoja2 ej.3.
 *
 * SOLUCIÓN: String::length como {@code Function<String,Integer>}.
 * Salida al ejecutar main:
 * 4
 * 10
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_UniFunctionStringLength_Resuelto {
    public static void main(String[] args) {
        // referencia
        Function<String, Integer> ref = String::length;
        // lambda
        Function<String, Integer> lam = t -> t.length();
        // java
        System.out.println(ref.apply("java"));
        // functional
        System.out.println(lam.apply("functional"));
    }
}
