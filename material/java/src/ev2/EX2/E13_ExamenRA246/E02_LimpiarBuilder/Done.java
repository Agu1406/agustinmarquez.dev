package ev2.EX2.E13_ExamenRA246.E02_LimpiarBuilder;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar cleanLetters con StringBuilder.
 *
 * SOLUCION: recorrer; append solo si isLetter; toLowerCase al final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /**
     * Deja solo letras y pasa a minusculas.
     *
     * @param text texto de entrada; null -> ""
     * @return letras en minuscula
     */
    public static String cleanLetters(String text) {
        StringBuilder limpio;
        int posicion;
        char letra;

        if (text == null) {
            return "";
        }
        limpio = new StringBuilder();
        for (posicion = 0; posicion < text.length(); posicion++) {
            letra = text.charAt(posicion);
            if (Character.isLetter(letra)) {
                limpio.append(letra);
            }
        }
        return limpio.toString().toLowerCase();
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
