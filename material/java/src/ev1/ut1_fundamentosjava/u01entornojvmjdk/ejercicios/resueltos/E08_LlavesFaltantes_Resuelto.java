package ev1.ut1_fundamentosjava.u01entornojvmjdk.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Este programa no compila porque faltan las llaves que abren y cierran la clase y el {@code main}. Compruébalo con el IDE o con {@code javac} y lee con atención el mensaje de error. Copia la idea en tu archivo, arréglala y haz que imprima el mensaje.</p>
 * <pre>
 * public class E08_LlavesFaltantes_Pendiente
 *     public static void main(String[] args)
 *         System.out.println("Mi programa tiene llaves");
 * </pre>
 * <p>Pista: toda llave de apertura necesita su llave de cierre.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> La clase necesita su par de llaves y el {@code main} el suyo. Cada llave de apertura tiene una de cierre, y el {@code println} va dentro de las del {@code main}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E08_LlavesFaltantes_Resuelto {
    public static void main(String[] args) {
        System.out.println("Mi programa tiene llaves");
    }
}
