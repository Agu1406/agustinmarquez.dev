package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// Supplier Double
import java.util.function.Supplier;

/**
 * OBJETIVO: Math::random como {@code Supplier<Double>}. Tres llamadas a get. Origen: TPP Hoja2
 * ej.7.
 *
 * SOLUCIÓN: Math::random como {@code Supplier<Double>}.
 * Salida al ejecutar main:
 * (tres doubles)
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E17_UniSupplierMathRandom_Resuelto {
    public static void main(String[] args) {
        // referencia
        java.util.function.Supplier<Double> ref = Math::random;
        // 1
        System.out.println(ref.get());
        // 2
        System.out.println(ref.get());
        // 3
        System.out.println(ref.get());
    }
}
