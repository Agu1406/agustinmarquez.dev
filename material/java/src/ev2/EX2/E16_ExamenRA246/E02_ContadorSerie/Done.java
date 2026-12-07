package ev2.EX2.E16_ExamenRA246.E02_ContadorSerie;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: contador static de instancias Serie.
 *
 * SOLUCION: creadas++ en el constructor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        String verdict;

        new SerieHecha();
        new SerieHecha();
        new SerieHecha();
        verdict = SerieHecha.getCreadas() == 3 ? "OK" : "ERRO";
        System.out.println("tras 3 new -> " + SerieHecha.getCreadas()
                + " [" + verdict + "]");
    }
}

class SerieHecha {
    private static int creadas;

    SerieHecha() {
        creadas++;
    }

    static int getCreadas() {
        return creadas;
    }
}
