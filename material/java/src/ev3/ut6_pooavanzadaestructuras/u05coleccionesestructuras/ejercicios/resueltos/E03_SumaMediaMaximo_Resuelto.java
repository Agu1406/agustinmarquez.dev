package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * OBJETIVO: Dada una lista de notas 7, 4, 9, 6 y 10, calcula la suma, la media y la nota
 * maxima. Usa Collections.max para el maximo.
 *
 * SOLUCIÓN: Un for-each acumula la suma, la media es la suma entre size() como double y
 * Collections.max devuelve la nota mas alta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_SumaMediaMaximo_Resuelto {

    public static void main(String[] args) {
        List<Integer> notas;
        int suma;
        double media;
        int maxima;

        notas = new ArrayList<>(List.of(7, 4, 9, 6, 10));
        suma = 0;
        for (int nota : notas) {
            suma += nota;
        }
        media = (double) suma / notas.size();
        maxima = Collections.max(notas);

        System.out.println("Suma: " + suma);
        System.out.println("Media: " + media);
        System.out.println("Maxima: " + maxima);
    }
}
