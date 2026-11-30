package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Predicate<T> devuelve boolean; se usa en filter, removeIf y composicion con and/or.
import java.util.function.Predicate;

/**
 * OBJETIVO: Filtra palabras con al menos 3 letras que empiecen por "a" usando predicado compuesto e
 * imprime resultado.
 *
 * SOLUCIÓN: largo.and(empiezaA) selecciona ana y arte e imprime lista filtrada. Conceptos:
 * Predicate.and composicion; filter en stream; Expresividad declarativa de reglas.
 * Salida al ejecutar main:
 * [ana, arte]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_PredicateCompuesto_Resuelto {
    public static void main(String[] args) {
        // Cuatro palabras con distintas longitudes e iniciales; base para predicados compuestos.
        List<String> palabras = List.of("sol", "ana", "arte", "b");
        // Predicate largo: length >= 3 descarta cadenas demasiado cortas como "b".
        Predicate<String> largo = texto -> texto.length() >= 3;
        // Predicate empiezaA: startsWith("a") selecciona ana y arte entre otras.
        Predicate<String> empiezaA = texto -> texto.startsWith("a");
        // largo.and(empiezaA) exige cumplir ambos criterios a la vez.
        Predicate<String> comp = largo.and(empiezaA);
        // stream.filter(comp).collect imprime [ana, arte]: unica combinacion valida.
        System.out.println(palabras.stream().filter(comp).collect(java.util.stream.Collectors.toList()));
    }
}
