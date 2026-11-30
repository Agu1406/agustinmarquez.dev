package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

import java.util.function.Function;

/**
 * Teoria: currying o currificacion (PDF diapos 36).
 *
 * Que es currying: transformar una funcion de varios argumentos f(a, b) en una cadena de
 * funciones de un argumento. f(a) devuelve una funcion que recibe b. En notacion,
 * f(A, B) -> C se escribe f(A) -> (B -> C).
 *
 * Por que se usa en lenguajes funcionales: todas las funciones tienen un solo parametro,
 * lo que facilita la composicion y la aplicacion parcial (fijas a y obtienes una funcion
 * a la que solo le falta b).
 *
 * En Java: no hay currying nativo. Se simula con {@code Function} anidadas o con metodos
 * que devuelven funciones ({@code sumarN}).
 *
 * Ventaja pedagogica: conecta con las funciones de orden superior y con patrones como
 * {@code sumarUno = sumarN.apply(1)}.
 *
 * Limitacion: la sintaxis es mas verbosa que en Haskell. Usalo solo cuando aporte
 * claridad, no por moda.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_Currificacion {

    public static int suma(int sumandoA, int sumandoB) {
        return sumandoA + sumandoB;
    }

    public static Function<Integer, Function<Integer, Integer>> sumaCurry() {
        return sumandoA -> sumandoB -> sumandoA + sumandoB;
    }

    public static void main(String[] args) {
        Function<Integer, Integer> suma2;
        Function<Integer, Function<Integer, Integer>> sumarN;
        Function<Integer, Integer> sumarUno;

        suma2 = sumaCurry().apply(2);
        sumarN = incremento -> valor -> valor + incremento;
        sumarUno = sumarN.apply(1);

        System.out.println("suma(2, 3): " + suma(2, 3));
        System.out.println("sumaCurry apply 2 y despues 3: " + suma2.apply(3));
        System.out.println("sumarUno(5): " + sumarUno.apply(5));
    }
}
