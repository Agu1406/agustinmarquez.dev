package ev2.EX2.E15_ExamenRA246.E04_MaximoEquipo;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: indice del maximo de puntos; -1 si vacio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static int indiceMaximo(Jugador[] equipo) {
        return -1;
    }

    public static void check(Jugador[] equipo, int expected, String etiqueta) {
        int result;
        String verdict;

        result = indiceMaximo(equipo);
        verdict = result == expected ? "OK" : "ERRO";
        System.out.println("indiceMaximo " + etiqueta + " -> " + result
                + " [" + verdict + "]");
    }

    public static void main(String[] args) {
        check(new Jugador[] {
                new Jugador("A", 12),
                new Jugador("B", 25),
                new Jugador("C", 8)
        }, 1, "[12,25,8]");
        check(new Jugador[0], -1, "vacio");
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
