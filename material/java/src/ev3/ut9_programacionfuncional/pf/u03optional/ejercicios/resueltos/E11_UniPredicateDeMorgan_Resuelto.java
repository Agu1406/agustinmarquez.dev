package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Predicate
import java.util.function.Predicate;

/**
 * OBJETIVO: Comprobar leyes De Morgan con Predicate. p: x>5, q: par; mostrar equivalencias para
 * varios x. Origen: TPP Hoja3 ej.3.
 *
 * SOLUCIÓN: Comprobar leyes De Morgan con Predicate.
 * Salida al ejecutar main:
 * (tabla booleana)
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_UniPredicateDeMorgan_Resuelto {
    public static void main(String[] args) {
        // p
        java.util.function.Predicate<Integer> p = x -> x > 5;
        // q
        java.util.function.Predicate<Integer> q = x -> x % 2 == 0;
        // casos
        int[] valores = {3, 4, 6, 9, 10};
        // bucle
        for (int x : valores) {
        // ley1
            System.out.println("x=" + x + " !(p&&q)= " + p.and(q).negate().test(x) + " !p||!q= " + (p.negate().or(q.negate()).test(x)));
        // ley2
            System.out.println("x=" + x + " !(p||q)= " + p.or(q).negate().test(x) + " !p&&!q= " + (p.negate().and(q.negate()).test(x)));
        // fin bucle
        }
    }
}
