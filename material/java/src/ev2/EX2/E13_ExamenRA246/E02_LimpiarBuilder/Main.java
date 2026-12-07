package ev2.EX2.E13_ExamenRA246.E02_LimpiarBuilder;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar cleanLetters con StringBuilder.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    /**
     * Deja solo letras y pasa a minusculas.
     *
     * @param text texto de entrada; null -> ""
     * @return letras en minuscula
     */
    public static String cleanLetters(String text) {
        return "";
    }

    public static void check(String text, String expected) {
        String result;
        String verdict;
        String shown;

        result = cleanLetters(text);
        verdict = expected.equals(result) ? "OK" : "ERRO";
        shown = text == null ? "null" : "\"" + text + "\"";
        System.out.println("cleanLetters " + shown + " -> \"" + result
                + "\" [" + verdict + "]");
    }

    public static void main(String[] args) {
        check("A1b!", "ab");
        check("Hola Mundo", "holamundo");
        check(null, "");
    }
}
