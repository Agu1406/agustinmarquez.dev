package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

/**
 * OBJETIVO: Envuelve posible (null) con ofNullable, usa orElse("nulo") e imprime.
 *
 * SOLUCIÓN: ofNullable(null).orElse("nulo") imprime "nulo" sin NPE. Conceptos: ofNullable vs of (of
 * no acepta null); Manejo explicito de ausencia; Patron defensivo frente a null.
 * Salida al ejecutar main:
 * nulo
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_OfNullable_Resuelto {
    public static void main(String[] args) {
        // Variable String posible = null simula dato ausente de codigo legacy.
        String posible = null;
        // ofNullable(null) crea Optional vacio; of(null) lanzaria NullPointerException.
        String val = Optional.ofNullable(posible).orElse("nulo");
        // Muestra "nulo": texto por defecto cuando la referencia envuelta era null.
        System.out.println(val);
    }
}
