package ev3.ut9_programacionfuncional.pf.u01lambda.teoria;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

/**
 * Teoria: expresiones lambda (PDF diapos 7-9).
 *
 * Que es una lambda: una funcion anonima, un trozo de comportamiento con parametros y
 * cuerpo, sin declarar una clase nueva. Sintaxis tipica: {@code (param1, param2) -> expresion}
 * o {@code param -> { bloque; }}.
 *
 * Por que se usa: muchas APIs de Java (Comparator, Runnable, streams) piden "algo que
 * haga X" una sola vez. Antes se escribia una clase anonima entera; la lambda dice lo
 * mismo en una linea cuando la logica es corta.
 *
 * Ejemplo en este archivo, en orden:
 * 1. Contar pares: bucle for frente a {@code stream().filter().count()}.
 * 2. Sumar pares por diez: bucle frente a filter + map + reduce.
 * 3. Ordenar palabras: clase anonima frente a lambda en {@code Comparator}.
 *
 * Guion de clase: en cada demo contrasta "yo controlo cada paso" frente a "describo lo
 * que quiero". Lee los comentarios de cada bloque en voz alta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_Lambda {

    public static void main(String[] args) {
        demostrarContarParesTradicionalVsFuncional();
        demostrarSumaParesPorDiezTradicionalVsFuncional();
        demostrarComparatorClaseAnonimaVsLambda();
    }

    /**
     * Primera introduccion: mismo resultado, distinto estilo.
     * Lista de ejemplo (1, 3, 5, 7, 9, 2, 4, 6, 8): pares (2, 4, 6, 8), total 4.
     */
    private static void demostrarContarParesTradicionalVsFuncional() {
        List<Integer> listaNumeros;
        int totalParesTradicional;
        int posicion;
        long totalParesFuncional;

        listaNumeros = List.of(1, 3, 5, 7, 9, 2, 4, 6, 8);
        totalParesTradicional = 0;

        System.out.println("EJEMPLO: contar numeros pares");
        System.out.println("Enfoque tradicional:");

        for (posicion = 0; posicion < listaNumeros.size(); posicion++) {
            if (listaNumeros.get(posicion) % 2 == 0) {
                totalParesTradicional++;
            }
        }
        System.out.println("En la lista hay " + totalParesTradicional + " pares.\n");

        System.out.println("Enfoque funcional (lambda + stream):");

        // Flujo mental: (1, 3, 5, 7, 9, 2, 4, 6, 8) --filter par--> (2, 4, 6, 8) --count--> 4
        // La lambda de filter solo pregunta: "es este numero par?".
        totalParesFuncional = listaNumeros.stream()
                .filter(numero -> numero % 2 == 0)
                .count();

        System.out.println("En la lista hay " + totalParesFuncional + " pares.\n");
    }

    /** PDF diapos 4-5: sumar pares por diez con bucle frente a stream. */
    private static void demostrarSumaParesPorDiezTradicionalVsFuncional() {
        List<Integer> listaNumeros;
        int resultadoImperativo;
        int resultadoFuncional;
        int posicion;

        listaNumeros = List.of(1, 2, 3, 4, 5, 6, 7, 8);
        resultadoImperativo = 0;

        System.out.println("EJEMPLO: sumar (pares * 10)");
        System.out.println("Enfoque tradicional:");

        for (posicion = 0; posicion < listaNumeros.size(); posicion++) {
            if (listaNumeros.get(posicion) % 2 == 0) {
                resultadoImperativo += listaNumeros.get(posicion) * 10;
            }
        }
        System.out.println("Resultado: " + resultadoImperativo);

        System.out.println("Enfoque funcional:");

        // Misma idea que contar pares, pero encadenando transformacion (map) y acumulacion (reduce).
        // filter -> se quedan los pares; map -> cada par pasa a par * 10; reduce -> los suma.
        // Integer::sum es una referencia a metodo, se ve en U04_ReferenciasMetodo.
        resultadoFuncional = listaNumeros.stream()
                .filter(numero -> numero % 2 == 0)
                .map(numero -> numero * 10)
                .reduce(0, Integer::sum);

        System.out.println("Resultado: " + resultadoFuncional + "\n");
    }

    /** PDF diapos 9: Comparator con clase anonima frente a lambda. */
    private static void demostrarComparatorClaseAnonimaVsLambda() {
        List<String> palabras;

        palabras = new ArrayList<>(List.of("java", "lambda", "stream", "pf"));

        System.out.println("EJEMPLO: ordenar por longitud de palabra");

        // Tradicional: clase anonima solo para implementar compare().
        // Mucho codigo para una regla simple (longitud de String).
        Collections.sort(palabras, new Comparator<String>() {
            @Override
            public int compare(String primeraPalabra, String segundaPalabra) {
                return primeraPalabra.length() - segundaPalabra.length();
            }
        });
        System.out.println("Orden con clase anonima: " + palabras);

        palabras = new ArrayList<>(List.of("java", "lambda", "stream", "pf"));

        // Lambda: misma regla de negocio, menos ceremonia.
        // El compilador sabe que implementa Comparator porque compare es su unico metodo abstracto (SAM).
        Collections.sort(palabras, (primeraPalabra, segundaPalabra) ->
                primeraPalabra.length() - segundaPalabra.length());
        System.out.println("Orden con lambda: " + palabras);
    }
}
