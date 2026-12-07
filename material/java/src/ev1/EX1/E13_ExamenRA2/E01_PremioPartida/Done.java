package ev1.EX1.E13_ExamenRA2.E01_PremioPartida;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar reward y las dos pruebas extra del enunciado.
 *
 * SOLUCION: validar puntos 0..999 y nivel bronce/prata/ouro con equals;
 * tramos base 10/25/60; extra 0/5/15; checks 100/bronce y 1000/ouro.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /**
     * Calcula las monedas que gana un jugador en una partida.
     *
     * @param points puntos de la partida, de 0 a 999
     * @param level  nivel: "bronce", "prata" u "ouro"
     * @return premio en monedas, o -1 si puntos o nivel no son validos
     */
    public static int reward(int points, String level) {
        int base;
        int extra;

        if (points < 0 || points > 999) {
            return -1;
        }
        if (level == null) {
            return -1;
        }

        if (points <= 99) {
            base = 10;
        } else if (points <= 499) {
            base = 25;
        } else {
            base = 60;
        }

        if (level.equals("bronce")) {
            extra = 0;
        } else if (level.equals("prata")) {
            extra = 5;
        } else if (level.equals("ouro")) {
            extra = 15;
        } else {
            return -1;
        }

        return base + extra;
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

        check(100, "bronce", 25);
        check(1000, "ouro", -1);
    }
}
