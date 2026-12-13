package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * Metodos genericos {@code mostrar} y {@code mayor}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_GenericosMetodos {

    static <T> void mostrar(List<T> lista) {
        int indice;

        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    static <T extends Comparable<T>> T mayor(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        List<Integer> enteros;
        List<String> nombres;

        enteros = new ArrayList<>();
        enteros.add(3);
        enteros.add(9);
        nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        mostrar(enteros);
        mostrar(nombres);
        System.out.println("mayor int: " + mayor(3, 9));
        System.out.println("mayor String: " + mayor("Ana", "Luis"));
    }
}
