package ev1.ut1_fundamentosjava.u01entornojvmjdk.teoria;

/**
 * OBJETIVO: Compilar y ejecutar desde la terminal con {@code javac} y {@code java},
 * y reconocer errores típicos de principiante. El IDE lo hace con un botón; aquí
 * vemos qué ocurre por debajo.
 *
 * CONTENIDO: Un {@code .java} es texto. La JVM no lo ejecuta directamente: primero
 * se compila a bytecode ({@code .class}) y después se lanza.
 *
 * - {@code javac}: compilador del JDK. Convierte {@code .java} en {@code .class}.
 * Necesita la ruta del archivo con extensión {@code .java}.
 * - {@code java}: lanza la JVM. Necesita el nombre de la clase (con paquete), sin
 * extensión.
 *
 * @author Agustin. A. Marquez. Pina
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 * @since 30/11/2026
 */
public class U04_CompilarYEjecutarTerminal {
    public static void main(String[] args) {
        /*
         * Si ves este mensaje en la terminal, significa que primero compilaste con javac
         * y después ejecutaste con java. El IDE hace los dos pasos con el botón de ejecutar.
         */
        System.out.println("Recuerda: javac compila el .java y java ejecuta la clase.");
    }
}
