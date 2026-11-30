package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// interfaz SAM booleana
import java.util.function.Predicate;

/**
 * OBJETIVO: Declara Predicate con String::isEmpty y lambda; test con cadena vacia y no vacia.
 * Origen: TPP Hoja2 ej.1.
 *
 * SOLUCIÓN: Elegir referencia compatible con Predicate y contrastar con lambda.
 * Salida al ejecutar main:
 * false
 * true
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_UniPredicateStringIsEmpty_Resuelto {
    public static void main(String[] args) {
        // referencia a metodo de instancia
        Predicate<String> conReferencia = String::isEmpty;
        // lambda equivalente
        Predicate<String> conLambda = texto -> texto.isEmpty();
        // cadena vacia
        System.out.println(conReferencia.test(""));
        // cadena no vacia
        System.out.println(conLambda.test("java"));
    }
}
