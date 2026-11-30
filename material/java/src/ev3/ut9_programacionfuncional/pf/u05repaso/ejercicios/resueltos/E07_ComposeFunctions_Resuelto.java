package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// Function<T,R> transforma un valor en otro; base para compose, andThen y pipelines.
import java.util.function.Function;

/**
 * OBJETIVO: Define f y g, compone f.compose(g), aplica a 3 e imprime (3*2+1=7).
 *
 * SOLUCIÓN: h.apply(3) = (3*2)+1 = 7 e imprime. Conceptos: Function.compose orden inverso;
 * Contraste andThen vs compose; Composicion funcional repaso.
 * Salida al ejecutar main:
 * 7
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ComposeFunctions_Resuelto {
    public static void main(String[] args) {
        // Function f incrementa; en compose se aplicara despues de g.
        Function<Integer, Integer> incrementar = valor -> valor + 1;
        // Function g multiplica por dos; compose(g) la ejecuta antes que f.
        Function<Integer, Integer> duplicar = valor -> valor * 2;
        // f.compose(g): apply(3) calcula g(3)=6 y luego f(6)=7 (orden inverso a andThen).
        Function<Integer, Integer> funcionCompuesta = incrementar.compose(duplicar);
        // Imprime 7 verificando compose: primero doble, despues suma uno.
        System.out.println(funcionCompuesta.apply(3));
    }
}
