package ev2.EX2.E13_ExamenRA246.E01_ContarVocales;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar countVowels.
 *
 * SOLUCION: recorrer charAt; vocales aeiou en minuscula tras toLowerCase
 * del caracter; null -> 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /**
     * Cuenta vocales aeiou (mayusculas o minusculas).
     *
     * @param text texto a analizar; null cuenta como 0
     * @return numero de vocales
     */
    public static int countVowels(String text) {
        int total;
        int posicion;
        char letra;

        if (text == null) {
            return 0;
        }
        total = 0;
        for (posicion = 0; posicion < text.length(); posicion++) {
            letra = Character.toLowerCase(text.charAt(posicion));
            if (letra == 'a' || letra == 'e' || letra == 'i'
                    || letra == 'o' || letra == 'u') {
                total++;
            }
        }
        return total;
    }

    public static void check(String text, int expected) {
        int result;
        String verdict;
        String shown;

        result = countVowels(text);
        verdict = result == expected ? "OK" : "ERRO";
        shown = text == null ? "null" : "\"" + text + "\"";
        System.out.println("countVowels " + shown + " -> " + result
                + " [" + verdict + "]");
    }

    public static void main(String[] args) {
        check("Hola", 2);
        check("XYZ", 0);
        check("", 0);
        check(null, 0);
    }
}
