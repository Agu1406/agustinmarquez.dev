package ev1.EX1.E13_ExamenRA2.E02_RondasTorneo;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar rounds con un bucle (sin formula ni Math).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    /**
     * Calcula las rondas de un torneo por eliminatorias.
     *
     * @param players numero de jugadores, una potencia de 2
     * @return cuantas rondas hacen falta para que quede un jugador
     */
    public static int rounds(int players) {
        // Provisional: sustituye esta linea por tu codigo
        return -1;
    }

    /**
     * Muestra las rondas de un torneo y si coinciden con lo esperado.
     *
     * @param players  numero de jugadores que se prueba
     * @param expected resultado que deberia devolver rounds
     */
    public static void check(int players, int expected) {
        int result;
        String verdict;

        result = rounds(players);
        verdict = result == expected ? "OK" : "ERRO";
        System.out.println("rounds " + players + " -> " + result
                + " [" + verdict + "]");
    }

    public static void main(String[] args) {
        check(8, 3);
        check(2, 1);
        check(1, 0);
        check(64, 6);
    }
}
