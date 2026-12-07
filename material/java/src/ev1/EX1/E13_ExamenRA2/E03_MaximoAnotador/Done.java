package ev1.EX1.E13_ExamenRA2.E03_MaximoAnotador;

import java.util.Arrays;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar topScorer y su JavaDoc.
 *
 * SOLUCION: recorrer el array guardando el indice del maximo; si hay
 * empate se queda el primero (mayor estricto, no >=).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /**
     * Devuelve la posicion del jugador con mas puntos (desde 0).
     * Si el maximo se repite, devuelve la primera posicion.
     *
     * @param points puntos de cada jugador (al menos un elemento)
     * @return la posicion del maximo, la primera si hay empate
     */
    public static int topScorer(int[] points) {
        int posicionMaxima;
        int posicion;

        posicionMaxima = 0;
        for (posicion = 1; posicion < points.length; posicion++) {
            if (points[posicion] > points[posicionMaxima]) {
                posicionMaxima = posicion;
            }
        }
        return posicionMaxima;
    }

    /**
     * Muestra la posicion del jugador con mas puntos y si coincide
     * con la esperada.
     *
     * @param points   puntos que se prueban
     * @param expected resultado que deberia devolver topScorer
     */
    public static void check(int[] points, int expected) {
        int result;
        String verdict;

        result = topScorer(points);
        verdict = result == expected ? "OK" : "ERRO";
        System.out.println("topScorer " + Arrays.toString(points)
                + " -> " + result + " [" + verdict + "]");
    }

    public static void main(String[] args) {
        check(new int[] {12, 25, 8}, 1);
        check(new int[] {30, 5, 30}, 0);
        check(new int[] {7}, 0);
    }
}
