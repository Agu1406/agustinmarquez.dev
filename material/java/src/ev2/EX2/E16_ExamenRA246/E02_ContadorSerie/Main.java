package ev2.EX2.E16_ExamenRA246.E02_ContadorSerie;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: contador static de instancias Serie.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        String verdict;

        new Serie();
        new Serie();
        new Serie();
        verdict = Serie.getCreadas() == 3 ? "OK" : "ERRO";
        System.out.println("tras 3 new -> " + Serie.getCreadas()
                + " [" + verdict + "]");
    }
}

class Serie {
    private static int creadas;

    Serie() {
        // Provisional: incrementar creadas
    }

    static int getCreadas() {
        return creadas;
    }
}
