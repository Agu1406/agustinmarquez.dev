package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// Supplier
import java.util.function.Supplier;
// builder
import java.util.function.Supplier;

/**
 * OBJETIVO: StringBuilder::new como Supplier. Dos builders con append distinto. Origen: TPP Hoja2
 * ej.8.
 *
 * SOLUCIÓN: StringBuilder::new como Supplier.
 * Salida al ejecutar main:
 * hola
 * mundo
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E18_UniSupplierStringBuilderNew_Resuelto {
    public static void main(String[] args) {
        // constructor ref
        java.util.function.Supplier<StringBuilder> ref = StringBuilder::new;
        // primer y segundo builder, creados con la referencia al constructor
        StringBuilder primerBuilder = ref.get();
        StringBuilder segundoBuilder = ref.get();
        // cada builder recibe su propio texto
        primerBuilder.append("hola");
        segundoBuilder.append("mundo");
        // hola
        System.out.println(primerBuilder);
        // mundo
        System.out.println(segundoBuilder);
    }
}
