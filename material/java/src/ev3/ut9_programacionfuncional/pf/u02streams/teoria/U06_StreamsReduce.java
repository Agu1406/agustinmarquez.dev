package ev3.ut9_programacionfuncional.pf.u02streams.teoria;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Teoria: reduce y collect (PDF diapos 26).
 *
 * Que son las operaciones terminales de agregacion: cierran el pipeline y producen un
 * resultado concreto, como un numero, un boolean, una List o un String.
 *
 * reduce: combina todos los elementos en un solo valor acumulando (suma, producto,
 * maximo). Recibe una identidad inicial y una funcion acumuladora
 * {@code (acumulador, elemento) -> ...}.
 *
 * collect: materializa el stream en una estructura con {@code toList()},
 * {@code joining("-")}, {@code groupingBy} y similares. Es la forma idiomatica de guardar
 * resultados sin mutar listas externas con forEach y add.
 *
 * Por que reduce y collect frente a un acumulador manual: expresas la agregacion en una
 * linea, con menos variables mutables, y encaja con RA6 (operaciones agregadas).
 *
 * Integer::sum en reduce equivale a {@code (a, b) -> a + b}: es una referencia a metodo
 * usada como lambda.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_StreamsReduce {

    public static void main(String[] args) {
        List<Integer> numeros;
        int suma;
        int sumaParesPorDiez;
        String unidos;

        numeros = List.of(1, 2, 3, 4, 5, 6, 7, 8);

        suma = numeros.stream().reduce(0, (acumulador, elemento) -> acumulador + elemento);
        System.out.println("Suma reduce: " + suma);

        sumaParesPorDiez = numeros.stream()
                .filter(numero -> numero % 2 == 0)
                .map(numero -> numero * 10)
                .reduce(0, Integer::sum);
        System.out.println("Suma pares * 10: " + sumaParesPorDiez);

        unidos = numeros.stream()
                .map(String::valueOf)
                .collect(Collectors.joining("-"));
        System.out.println("joining: " + unidos);
    }
}
