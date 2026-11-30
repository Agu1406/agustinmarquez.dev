package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Teoria: operaciones intermedias (PDF diapos 20-23).
 *
 * Que son: pasos del pipeline que transforman el stream pero no lo cierran, porque
 * devuelven otro Stream. Son perezosas: no hacen trabajo hasta que llega una terminal.
 *
 * Las mas usadas:
 * - {@code filter}: se queda con los elementos que cumplen una condicion.
 * - {@code map}: transforma cada elemento (uno a uno).
 * - {@code flatMap}: aplana estructuras anidadas (List de List a un stream plano).
 * - {@code distinct}: elimina duplicados segun equals.
 * - {@code sorted}: ordena (natural o con Comparator).
 * - {@code limit} y {@code skip}: trocean la secuencia (paginacion simple).
 *
 * Por que mejor que bucles encadenados: cada paso tiene un nombre estandar y no mezclas
 * filtrado, deduplicado y corte en un unico for confuso.
 *
 * map frente a flatMap: map convierte cada elemento; flatMap convierte cada elemento en
 * otro stream y los fusiona. Ejemplo: una lista de listas de numeros pasa a un solo
 * stream de numeros.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_StreamsOperacionesIntermedias {

    public static void main(String[] args) {
        List<String> nombres;
        List<String> troceado;
        List<Integer> longitudes;
        List<List<Integer>> anidadas;
        List<Integer> cuadrados;

        nombres = List.of("Ana Lopez", "Bob", "Ana Garcia", "Carlos", "Ana");
        anidadas = Arrays.asList(
                Arrays.asList(1, 5, 9),
                Arrays.asList(6, 8, 11));

        troceado = nombres.stream()
                .filter(texto -> texto.contains(" "))
                .distinct()
                .limit(2)
                .collect(Collectors.toList());
        System.out.println("filter + distinct + limit: " + troceado);

        longitudes = nombres.stream()
                .map(String::length)
                .collect(Collectors.toList());
        System.out.println("map length: " + longitudes);

        cuadrados = anidadas.stream()
                .flatMap(listaInterna -> listaInterna.stream())
                .map(numero -> numero * numero)
                .collect(Collectors.toList());
        System.out.println("flatMap + map cuadrado: " + cuadrados);
    }
}
