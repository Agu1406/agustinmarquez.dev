package ev1.EX1.E13_ExamenRA2.E01_PremioPartida;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar reward y las dos pruebas extra del enunciado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    /**
     * Calcula las monedas que gana un jugador en una partida.
     *
     * @param points puntos de la partida, de 0 a 999
     * @param level  nivel: "bronce", "prata" u "ouro"
     * @return premio en monedas, o -1 si puntos o nivel no son validos
     */
    public static int reward(int points, String level) {
        // Provisional: sustituye esta linea por tu codigo
        return 0;
    }

    /**
     * Muestra el premio de una partida y si coincide con lo esperado.
     *
     * @param points   puntos que se prueban
     * @param level    nivel que se prueba
     * @param expected resultado que deberia devolver reward
     */
    public static void check(int points, String level, int expected) {
        int result;
        String verdict;

        result = reward(points, level);
        verdict = result == expected ? "OK" : "ERRO";
        System.out.println("reward " + points + " \"" + level
                + "\" -> " + result + " [" + verdict + "]");
    }

    public static void main(String[] args) {
        check(50, "bronce", 10);
        check(250, "prata", 30);
        check(700, "ouro", 75);

        // Anade aqui las dos pruebas que pide el enunciado
    }
}
