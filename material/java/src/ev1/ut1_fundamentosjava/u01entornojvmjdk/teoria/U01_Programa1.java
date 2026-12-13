package ev1.ut1_fundamentosjava.u01entornojvmjdk.teoria;

/**
 * OBJETIVO: Distinguir JVM y JDK al instalar Java, y comprobar el entorno con un
 * primer {@code System.out.println}.
 *
 * - JVM (Java Virtual Machine): ejecuta el bytecode y lo adapta a tu sistema.
 * - JDK (Java Development Kit): incluye el compilador y las herramientas para crear
 * programas. Con el JDK también puedes ejecutar (lleva la JVM).
 * - Quien solo usa programas Java suele bastarle la JVM; nosotros necesitamos el JDK.
 *
 * La línea {@code package} organiza carpetas; de momento puedes ignorarla.
 *
 * @author Agustin. A. Marquez. Pina
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 * @since 03/06/2026
 */
public class U01_Programa1 {
    public static void main(String[] args) {
        System.out.println("¡Hola mundo! Esta es tu primera lección.");
    }
}
