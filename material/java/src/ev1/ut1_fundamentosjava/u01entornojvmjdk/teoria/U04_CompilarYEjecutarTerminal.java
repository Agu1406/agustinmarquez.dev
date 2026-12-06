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
 * Comprobar el entorno en cualquier terminal:
 *
 * java -version
 * javac -version
 *
 * Si {@code javac} no se reconoce, tienes JVM pero no JDK, o el JDK no está en el
 * {@code PATH}.
 *
 * Opción A: entra en la carpeta de este demo ({@code …/teoria}) y compila el
 * {@code .java} con nombre corto. Al ejecutar usas el nombre completo de la
 * clase (paquete con puntos):
 *
 * cd material/java/src/ev1/ut1_fundamentosjava/u01entornojvmjdk/teoria
 * javac U04_CompilarYEjecutarTerminal.java
 * java ev1.ut1_fundamentosjava.u01entornojvmjdk.teoria.U04_CompilarYEjecutarTerminal
 *
 * Al compilar usas el fichero local; al ejecutar, puntos ({@code .}) y el
 * paquete completo. El {@code .class} queda junto al {@code .java}.
 *
 * Opción B: carpeta de salida con {@code -d}. Evita mezclar {@code .class} con el
 * código fuente; {@code -cp} indica a {@code java} dónde buscar. Desde
 * {@code material/java}:
 *
 * cd material/java
 * javac -d out src/ev1/ut1_fundamentosjava/u01entornojvmjdk/teoria/U04_CompilarYEjecutarTerminal.java
 * java -cp out ev1.ut1_fundamentosjava.u01entornojvmjdk.teoria.U04_CompilarYEjecutarTerminal
 *
 * {@code javac -d} crea dentro de {@code out} las carpetas del paquete.
 *
 * Errores comunes:
 *
 * - {@code 'javac' no se reconoce como un comando}: JDK sin instalar o fuera del
 * {@code PATH}.
 * - {@code error: file not found}: carpeta equivocada o ruta del {@code .java} mal.
 * - {@code class X is public, should be declared in a file named X.java}: el nombre
 * de la clase pública no coincide con el del archivo (mayúsculas incluidas).
 * - {@code error: ';' expected} o {@code reached end of file while parsing}: falta
 * un punto y coma o una llave de cierre.
 * - {@code Could not find or load main class}: ejecutaste con extensión, sin
 * paquete, o desde otra carpeta. Usa el nombre completo con puntos.
 * - {@code NoSuchMethodError: main}: el {@code main} no está escrito exactamente
 * como {@code public static void main(String[] args)}.
 *
 * Aún no hace falta entender {@code public} ni {@code static}; memoriza la
 * estructura y úsala siempre igual.
 *
 * @author Agustin. A. Marquez. Pina
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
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
