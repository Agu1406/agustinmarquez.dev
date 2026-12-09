package ev3.ut9_programacionfuncional.pf.u03optional.teoria;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;

/**
 * Teoria: composicion funcional (PDF diapos 13-14).
 *
 * Que es composicion: unir funciones, comparadores o predicados pequenos en reglas mas
 * grandes sin reescribir la logica entera cada vez.
 *
 * Function: {@code f.andThen(g)} aplica f y despues g, es decir g(f(x)). {@code f.compose(g)}
 * aplica g antes de f, es decir f(g(x)). El orden es distinto, conviene nombrarlos en voz alta.
 *
 * Comparator: {@code comparing} elige la clave, {@code thenComparing} desempata y
 * {@code reversed} invierte el orden. Sustituye comparadores manuales largos en sort.
 *
 * Predicate: {@code and}, {@code or} y {@code negate} combinan condiciones reutilizables
 * (por ejemplo "blanco" y "barato").
 *
 * Por que mejor que un if gigante: cada pieza tiene nombre, se testea por separado y el
 * codigo declara la regla de negocio de forma legible.
 *
 * Ejemplo: funciones encadenadas, ordenacion de coches y predicado compuesto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_ComposicionFuncional {

    static final class Coche {
        private final String color;
        private final double precio;
        private final int hp;

        Coche(String color, double precio, int hp) {
            this.color = color;
            this.precio = precio;
            this.hp = hp;
        }

        String color() {
            return color;
        }

        double precio() {
            return precio;
        }

        int hp() {
            return hp;
        }

        @Override
        public String toString() {
            return color + " " + precio + " EUR " + hp + " hp";
        }
    }

    public static void main(String[] args) {
        Function<Integer, Integer> incrementar;
        Function<Integer, Integer> duplicar;
        Function<Integer, Integer> incrementarDespuesDuplicar;
        Function<Integer, Integer> duplicarDespuesIncrementar;
        Coche cocheBlancoBarato;
        Coche cocheNegroCaro;
        Coche cocheBlancoMedio;
        Comparator<Coche> porPrecioYHp;
        List<Coche> ordenados;
        Predicate<Coche> esBlanco;
        Predicate<Coche> noBlancoBarato;

        incrementar = valor -> valor + 1;
        duplicar = valor -> valor * 2;
        incrementarDespuesDuplicar = incrementar.andThen(duplicar);
        duplicarDespuesIncrementar = incrementar.compose(duplicar);
        cocheBlancoBarato = new Coche("white", 15000, 90);
        cocheNegroCaro = new Coche("black", 25000, 120);
        cocheBlancoMedio = new Coche("white", 18000, 100);
        porPrecioYHp = Comparator
                .comparing(Coche::precio)
                .reversed()
                .thenComparing(Coche::hp);
        ordenados = new ArrayList<>(Arrays.asList(cocheBlancoBarato, cocheNegroCaro, cocheBlancoMedio));
        esBlanco = coche -> "white".equals(coche.color());
        noBlancoBarato = esBlanco.negate().and(coche -> coche.precio() < 20000);

        System.out.println("andThen duplicar(incrementar(1)): " + incrementarDespuesDuplicar.apply(1));
        System.out.println("compose incrementar(duplicar(1)): " + duplicarDespuesIncrementar.apply(1));

        ordenados.sort(porPrecioYHp);
        System.out.println("Orden coche (precio descendente, luego hp): " + ordenados);

        System.out.println("cocheBlancoBarato cumple noBlancoBarato: " + noBlancoBarato.test(cocheBlancoBarato));
        System.out.println("cocheNegroCaro cumple noBlancoBarato: " + noBlancoBarato.test(cocheNegroCaro));
    }
}
