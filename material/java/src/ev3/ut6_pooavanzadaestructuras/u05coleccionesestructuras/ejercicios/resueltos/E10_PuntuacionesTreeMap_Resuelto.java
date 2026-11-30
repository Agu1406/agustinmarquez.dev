package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.Map;
import java.util.TreeMap;

/**
 * OBJETIVO: Acumula las puntuaciones de varias partidas por jugador usando un TreeMap y merge.
 * Muestra el total de cada jugador y quien tiene mas puntos.
 *
 * SOLUCIÓN: Dos arrays paralelos con jugador y puntos. merge(jugador, puntos, Integer::sum)
 * acumula. Despues se recorre entrySet guardando el maximo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_PuntuacionesTreeMap_Resuelto {

    public static void main(String[] args) {
        String[] jugadores;
        int[] puntos;
        Map<String, Integer> totales;
        String mejorJugador;
        int mejorPuntuacion;
        int indice;

        jugadores = new String[]{"Ana", "Luis", "Ana", "Marta", "Luis", "Ana"};
        puntos = new int[]{10, 25, 30, 15, 5, 20};
        totales = new TreeMap<>();
        mejorJugador = "";
        mejorPuntuacion = -1;

        for (indice = 0; indice < jugadores.length; indice++) {
            totales.merge(jugadores[indice], puntos[indice], Integer::sum);
        }

        for (Map.Entry<String, Integer> entrada : totales.entrySet()) {
            System.out.println(entrada.getKey() + ": " + entrada.getValue());
            if (entrada.getValue() > mejorPuntuacion) {
                mejorPuntuacion = entrada.getValue();
                mejorJugador = entrada.getKey();
            }
        }
        System.out.println("Gana " + mejorJugador + " con " + mejorPuntuacion);
    }
}
