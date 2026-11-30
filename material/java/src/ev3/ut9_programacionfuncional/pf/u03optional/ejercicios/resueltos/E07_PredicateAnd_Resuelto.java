package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Predicate<T> devuelve boolean; se usa en filter, removeIf y composicion con and/or.
import java.util.function.Predicate;

/**
 * OBJETIVO: Crea esPar y esGrande (>10), combina con and y prueba 12 y 7; imprime ambos booleanos.
 *
 * SOLUCIÓN: 12 cumple (true), 7 no (false); imprime ambos resultados de test. Conceptos:
 * Predicate.and composicion; test evalua condicion; Reutilizacion de predicados base.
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
public class E07_PredicateAnd_Resuelto {
    public static void main(String[] args) {
        // Lambda numero % 2 == 0 reutilizable como bloque de condicion par.
        Predicate<Integer> esPar = numero -> numero % 2 == 0;
        // Segundo Predicate independiente; se combinara con AND al anterior.
        Predicate<Integer> esGrande = numero -> numero > 10;
        // esPar.and(esGrande) exige cumplir ambas condiciones simultaneamente.
        Predicate<Integer> ambos = esPar.and(esGrande);
        // 12 es par y >10; test devuelve true e imprime confirmacion.
        System.out.println(ambos.test(12));
        // 7 es impar; aunque no supere 10, falla por par y test devuelve false.
        System.out.println(ambos.test(7));
    }
}
