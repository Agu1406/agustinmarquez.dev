package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// Supplier<T> es SAM sin parametros: get() produce un valor cuando se invoca.
import java.util.function.Supplier;

/**
 * OBJETIVO: Define un {@code Supplier<String>} que devuelva "Programacion funcional", obten su
 * valor con get() e imprimelo.
 *
 * SOLUCIÓN: Crea un Supplier lambda que produce un String fijo y lo imprime tras invocar get().
 * Conceptos: SAM Supplier: T get(); Lambda sin parametros; Evaluacion al llamar get, no al
 * declarar.
 * Salida al ejecutar main:
 * Programacion funcional
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_SupplierMensaje_Resuelto {
    public static void main(String[] args) {
        // Supplier lambda sin parametros; el cuerpo devuelve el String al llamar get().
        Supplier<String> mensaje = () -> "Programacion funcional";
        // get() evalua la lambda y println muestra el texto producido por el Supplier.
        System.out.println(mensaje.get());
    }
}
