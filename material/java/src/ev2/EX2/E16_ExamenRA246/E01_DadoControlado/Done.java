package ev2.EX2.E16_ExamenRA246.E01_DadoControlado;

import java.util.Random;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: rollDie recibe Random; valores 1..6.
 *
 * SOLUCION: return 1 + random.nextInt(6).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static int rollDie(Random random) {
        return 1 + random.nextInt(6);
    }

    public static void main(String[] args) {
        Random random;
        int tirada;
        int posicion;
        boolean valido;

        random = new Random(1);
        valido = true;
        for (posicion = 0; posicion < 100; posicion++) {
            tirada = rollDie(random);
            if (tirada < 1 || tirada > 6) {
                valido = false;
            }
        }
        System.out.println("100 tiradas en 1..6 -> "
                + (valido ? "OK" : "ERRO"));
    }
}
