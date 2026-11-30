package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// Function parse
import java.util.function.Function;

/**
 * OBJETIVO: Integer::parseInt convierte String a Integer. Ambas formas; "10" y "123". Origen: TPP
 * Hoja2 ej.4.
 *
 * SOLUCIÓN: Integer::parseInt convierte String a Integer.
 * Salida al ejecutar main:
 * 10
 * 123
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_UniFunctionParseInt_Resuelto {
    public static void main(String[] args) {
        // estatico
        Function<String, Integer> ref = Integer::parseInt;
        // lambda
        Function<String, Integer> lam = s -> Integer.parseInt(s);
        // 10
        System.out.println(ref.apply("10"));
        // 123
        System.out.println(lam.apply("123"));
    }
}
