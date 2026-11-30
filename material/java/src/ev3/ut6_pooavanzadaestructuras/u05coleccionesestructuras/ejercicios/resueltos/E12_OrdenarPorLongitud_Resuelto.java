package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * OBJETIVO: Ordena una lista de palabras por longitud ascendente y, si empatan,
 * alfabeticamente. Usa Comparator.comparingInt y thenComparing.
 *
 * SOLUCIÓN: list.sort recibe Comparator.comparingInt(String::length) encadenado con
 * thenComparing(Comparator.naturalOrder()).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_OrdenarPorLongitud_Resuelto {

    public static void main(String[] args) {
        List<String> palabras;

        palabras = new ArrayList<>(List.of("java", "sql", "poo", "hilos", "mapa", "set", "cola"));
        palabras.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));

        System.out.println("Por longitud y alfabeto: " + palabras);
    }
}
