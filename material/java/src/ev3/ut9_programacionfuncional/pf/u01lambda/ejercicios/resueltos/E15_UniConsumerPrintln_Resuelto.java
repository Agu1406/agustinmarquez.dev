package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;



/**
 * OBJETIVO: System.out::println como {@code Consumer<String>}. Imprimir dos mensajes con :: y
 * lambda. Origen: TPP Hoja2 ej.5.
 *
 * SOLUCIÓN: System.out::println como {@code Consumer<String>}.
 * Salida al ejecutar main:
 * (dos lineas)
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E15_UniConsumerPrintln_Resuelto {
    public static void main(String[] args) {
        // referencia
        java.util.function.Consumer<String> ref = System.out::println;
        // lambda
        java.util.function.Consumer<String> lam = m -> System.out.println(m);
        // primera
        ref.accept("con referencia");
        // segunda
        lam.accept("con lambda");
    }
}
