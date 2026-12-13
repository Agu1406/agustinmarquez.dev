package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * Comodin {@code ? extends Number} para sumar listas numericas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_GenericosComodines {

    static double sumar(List<? extends Number> lista) {
        double total;
        int indice;

        total = 0;
        for (indice = 0; indice < lista.size(); indice++) {
            total += lista.get(indice).doubleValue();
        }
        return total;
    }

    public static void main(String[] args) {
        List<Integer> enteros;
        List<Double> decimales;

        enteros = new ArrayList<>();
        enteros.add(2);
        enteros.add(3);
        decimales = new ArrayList<>();
        decimales.add(1.5);
        decimales.add(2.5);
        System.out.println("suma enteros: " + sumar(enteros));
        System.out.println("suma decimales: " + sumar(decimales));
    }
}
