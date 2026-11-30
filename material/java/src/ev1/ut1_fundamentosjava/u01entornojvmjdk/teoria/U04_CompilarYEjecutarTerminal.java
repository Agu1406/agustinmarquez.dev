package ev1.ut1_fundamentosjava.u01entornojvmjdk.teoria;
/**
 * OBJETIVO: Compilar y ejecutar un programa Java desde la terminal con {@code javac} y
 * {@code java}, y reconocer los errores más comunes de principiante. El IDE hace esto por ti con un
 * botón; aquí vemos qué pasa por debajo.
 *
 *
 * CONTENIDO: Un archivo {@code .java} es texto que escribimos nosotros. La JVM no lo
 * entiende directamente: antes hay que compilarlo a bytecode ({@code .class}) y después
 * ejecutarlo.
 *
 * 
 * - {@code javac}: compilador del JDK. Convierte {@code .java} en {@code .class}. Necesita la
 * ruta del archivo y la extensión {@code .java}.
 * - {@code java}: lanza la JVM y ejecuta la clase. Necesita el nombre de la clase
 * (con su paquete), sin extensión.
 * 
 *
 * Comprobar el entorno: (en una terminal cualquiera):
 * 
 * java -version
 * javac -version
 * 
 * Si {@code javac} no se reconoce, tienes JVM pero no JDK, o el JDK no está en el {@code PATH}.
 *
 * Opción A: compilar desde la carpeta {@code src} (la que contiene {@code ev1}). Es la más
 * simple porque la ruta del archivo coincide con la línea {@code package}:
 * 
 * cd material/java/src
 * javac ev1/ut1_fundamentosjava/u01entornojvmjdk/teoria/U04_CompilarYEjecutarTerminal.java
 * java ev1.ut1_fundamentosjava.u01entornojvmjdk.teoria.U04_CompilarYEjecutarTerminal
 * 
 * Fíjate: al compilar se escriben barras ({@code /}) porque es una ruta de archivo; al ejecutar se
 * escriben puntos ({@code .}) porque es el nombre completo de la clase (paquete + clase).
 * El {@code .class} queda junto al {@code .java}.
 *
 * Opción B: carpeta de salida con {@code -d}. Para no mezclar {@code .class} con el código
 * fuente, indicamos dónde dejarlos y luego decimos a {@code java} dónde buscarlos con
 * {@code -cp} (classpath):
 * 
 * cd material/java/src
 * javac -d ../out ev1/ut1_fundamentosjava/u01entornojvmjdk/teoria/U04_CompilarYEjecutarTerminal.java
 * java -cp ../out ev1.ut1_fundamentosjava.u01entornojvmjdk.teoria.U04_CompilarYEjecutarTerminal
 * 
 * {@code javac -d} crea dentro de {@code out} las carpetas del paquete automáticamente.
 *
 * Errores comunes: 
 * 
 * - {@code 'javac' no se reconoce como un comando}: JDK sin instalar o fuera del {@code PATH}.
 * - {@code error: file not found}: estás en otra carpeta o la ruta del {@code .java} está mal.
 * - {@code class X is public, should be declared in a file named X.java}: el nombre de la clase
 * pública no coincide con el del archivo (mayúsculas incluidas).
 * - {@code error: ';' expected} o {@code reached end of file while parsing}: falta un punto y coma
 * o una llave de cierre.
 * - {@code Could not find or load main class}: ejecutaste con extensión ({@code .class}), sin el
 * paquete, o desde una carpeta equivocada. Revisa que uses el nombre completo con puntos.
 * - {@code NoSuchMethodError: main}: el {@code main} no está escrito exactamente como
 * {@code public static void main(String[] args)}.
 * 
 *
 * Recuerda: aún no hace falta entender {@code public} ni {@code static}; memoriza la estructura
 * y úsala siempre igual.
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
