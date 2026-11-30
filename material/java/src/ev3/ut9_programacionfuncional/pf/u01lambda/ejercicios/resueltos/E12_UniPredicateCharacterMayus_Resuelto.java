package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// Predicate sobre Character
import java.util.function.Predicate;

/**
 * OBJETIVO: Metodo estatico Character::isUpperCase como Predicate. Referencia y lambda; probar 'A'
 * y 'a'. Origen: TPP Hoja2 ej.2.
 *
 * SOLUCIÓN: Metodo estatico Character::isUpperCase como Predicate.
 * Salida al ejecutar main:
 * true
 * false
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_UniPredicateCharacterMayus_Resuelto {
    public static void main(String[] args) {
        // metodo estatico
        Predicate<Character> ref = Character::isUpperCase;
        // lambda
        Predicate<Character> lam = c -> Character.isUpperCase(c);
        // mayuscula
        System.out.println(ref.test('A'));
        // minuscula
        System.out.println(lam.test('a'));
    }
}
