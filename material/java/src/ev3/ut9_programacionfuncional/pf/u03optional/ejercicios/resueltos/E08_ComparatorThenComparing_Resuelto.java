package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Comparator define reglas de orden; comparing y thenComparing construyen criterios compuestos.
import java.util.Comparator;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;

/**
 * OBJETIVO: Ordena palabras primero por numero de letras y, a igual longitud, alfabeticamente.
 * Imprime la lista ordenada.
 *
 * SOLUCIÓN: Ordena [aa,b,cc,a] en [a,b,aa,cc] e imprime. Conceptos: comparing clave primaria;
 * thenComparing desempate; List.sort con Comparator.
 * Salida al ejecutar main:
 * [a, b, aa, cc]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ComparatorThenComparing_Resuelto {
    public static void main(String[] args) {
        // Cuatro palabras de distinta longitud; sort usara longitud y luego texto.
        List<String> palabras = new ArrayList<>(List.of("aa", "b", "cc", "a"));
        // comparing(length).thenComparing(s->s) desempata alfabeticamente a igual longitud.
        palabras.sort(Comparator.comparing(String::length).thenComparing(texto -> texto));
        // Muestra [a, b, aa, cc]: primero cortas, luego largas, desempate lexicografico.
        System.out.println(palabras);
    }
}
