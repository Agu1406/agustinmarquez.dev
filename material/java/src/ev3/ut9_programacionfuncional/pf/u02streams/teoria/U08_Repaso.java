package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/**
 * Teoria: repaso de u02streams.
 *
 * Objetivo: consolidar el recorrido completo de un pipeline (fuente, intermedias,
 * terminal) antes de pasar a los ejercicios del subtema y a Optional.
 *
 * Que repasar, en orden:
 * 1. U01_StreamsFundamentos: stream frente a bucles.
 * 2. U02_StreamsGeneracion: of, Arrays.stream, iterate y generate.
 * 3. U03_StreamsOperacionesIntermedias: filter, map, flatMap, distinct, sorted, limit.
 * 4. U04_StreamsPereza: sin terminal no hay recorrido.
 * 5. U05_StreamsBusqueda: findFirst, anyMatch, allMatch, noneMatch.
 * 6. U06_StreamsReduce: reduce y collect.
 * 7. U07_StreamsParalelos: parallelStream y sus limites.
 *
 * Esta demo recorre el pipeline completo sobre una lista de ciudades.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U08_Repaso {

    public static void main(String[] args) {
        List<String> ciudades;
        List<String> resultado;
        Optional<String> primeraLarga;
        long totalConA;
        int sumaLongitudes;
        String unidas;
        List<Integer> cuadrados;

        ciudades = List.of("Madrid", "Cadiz", "Malaga", "Almeria", "Lugo", "Madrid");

        resultado = ciudades.stream()
                .distinct()
                .filter(ciudad -> ciudad.length() > 4)
                .sorted()
                .map(String::toUpperCase)
                .collect(Collectors.toList());
        System.out.println("distinct + filter + sorted + map: " + resultado);

        primeraLarga = ciudades.stream().filter(ciudad -> ciudad.length() > 6).findFirst();
        System.out.println("findFirst (mas de 6 letras): " + primeraLarga.orElse("ninguna"));

        totalConA = ciudades.stream().filter(ciudad -> ciudad.contains("a")).count();
        System.out.println("Ciudades con a minuscula: " + totalConA);

        sumaLongitudes = ciudades.stream().map(String::length).reduce(0, Integer::sum);
        System.out.println("Suma de longitudes: " + sumaLongitudes);

        unidas = ciudades.stream().distinct().collect(Collectors.joining(", "));
        System.out.println("joining: " + unidas);

        cuadrados = Stream.iterate(1, numero -> numero + 1).limit(5).map(numero -> numero * numero)
                .collect(Collectors.toList());
        System.out.println("iterate + limit + map: " + cuadrados);

        System.out.println("\nCuando lo domines, pasa a ejercicios/ y despues a u03optional.");
    }
}
