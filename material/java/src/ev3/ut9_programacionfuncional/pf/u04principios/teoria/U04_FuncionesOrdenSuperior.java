package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

import java.util.function.Function;
import java.util.function.Predicate;

/**
 * Teoria: funciones de orden superior (PDF diapos 33-34).
 *
 * Que es una funcion de orden superior (HOF): una funcion que recibe otra funcion como
 * parametro o que devuelve una funcion como resultado.
 *
 * Que es una funcion de primera clase: las funciones se tratan como valores. Se guardan
 * en variables, se pasan a metodos y se devuelven. En Java esto llego de forma explicita
 * con lambda e interfaces funcionales.
 *
 * Por que se usa: parametrizas el comportamiento. Un mismo metodo {@code checkNumberFor}
 * puede probar "mayor que 3", "par", etc. cambiando solo el Predicate que le pasas.
 *
 * Ventaja frente a copiar y pegar ifs: menos duplicacion, reglas reutilizables y codigo
 * alineado con los streams (filter recibe un Predicate).
 *
 * Ejemplo: HOF con Predicate y funciones que devuelven funciones (curry manual).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_FuncionesOrdenSuperior {

    public static boolean checkNumberFor(double valor, Predicate<Double> condicion) {
        return condicion.test(valor);
    }

    public static void main(String[] args) {
        Function<Integer, Function<Integer, Integer>> sumarN;
        Function<Integer, Integer> sumarUno;
        Function<String, Integer> textoAEntero;
        Function<Integer, Integer> incrementarUno;

        sumarN = incremento -> valor -> valor + incremento;
        sumarUno = sumarN.apply(1);
        textoAEntero = Integer::parseInt;
        incrementarUno = numero -> numero + 1;

        System.out.println("checkNumberFor(3.5, n > 3): "
                + checkNumberFor(3.5, valor -> valor > 3.0));
        System.out.println("textoAEntero: " + textoAEntero.apply("3"));
        System.out.println("sumarUno: " + sumarUno.apply(6));
        System.out.println("incrementarUno: " + incrementarUno.apply(6));
    }
}
