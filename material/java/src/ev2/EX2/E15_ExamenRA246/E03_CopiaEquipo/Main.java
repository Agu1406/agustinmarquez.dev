package ev2.EX2.E15_ExamenRA246.E03_CopiaEquipo;

import java.util.Arrays;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: copia superficial vs profunda de Jugador[].
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static Jugador[] copiaSuperficial(Jugador[] origen) {
        return null;
    }

    public static Jugador[] copiaProfunda(Jugador[] origen) {
        return null;
    }

    public static void main(String[] args) {
        Jugador[] origen;
        Jugador[] superficial;
        Jugador[] profunda;
        String verdict;

        origen = new Jugador[] {new Jugador("Ana", 10)};
        superficial = copiaSuperficial(origen);
        profunda = copiaProfunda(origen);
        origen[0].puntos = 99;

        verdict = superficial != null && superficial[0].puntos == 99 ? "OK" : "ERRO";
        System.out.println("superficial comparte -> "
                + (superficial != null && superficial[0].puntos == 99)
                + " [" + verdict + "]");

        verdict = profunda != null && profunda[0].puntos == 10 ? "OK" : "ERRO";
        System.out.println("profunda aislada -> "
                + (profunda != null && profunda[0].puntos == 10)
                + " [" + verdict + "]");
    }
}

class Jugador {
    String nombre;
    int puntos;

    Jugador(String nombre, int puntos) {
        this.nombre = nombre;
        this.puntos = puntos;
    }
}
