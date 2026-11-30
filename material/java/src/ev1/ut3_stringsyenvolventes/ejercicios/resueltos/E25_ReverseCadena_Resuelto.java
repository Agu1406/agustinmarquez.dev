package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Invierte la palabra Java con reverse() de StringBuilder. Muestra la palabra
 * original y la invertida como String.
 *
 * SOLUCIÓN: StringBuilder tiene reverse, String no. Se crea el StringBuilder desde el String,
 * se invierte y se convierte de nuevo con toString.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E25_ReverseCadena_Resuelto {
    public static void main(String[] args) {
        String palabra = "Java";
        StringBuilder constructor = new StringBuilder(palabra);
        String invertida;

        invertida = constructor.reverse().toString();
        System.out.println("Original: " + palabra);
        System.out.println("Invertida: " + invertida);
    }
}
