package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

/**
 * OBJETIVO: Obtiene valor de Optional creado desde null con orElse "NA" e imprime.
 *
 * SOLUCIÓN: Imprime NA. Conceptos: Repaso Optional; ofNullable + orElse; Evitar null en salida.
 * Salida al ejecutar main:
 * NA
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_OptionalOrElse_Resuelto {
    public static void main(String[] args) {
        // ofNullable(null).orElse("NA") sustituye ausencia de referencia por NA.
        String r = Optional.<String>ofNullable(null).orElse("NA");
        // Muestra NA: valor por defecto cuando no hay String presente en el Optional.
        System.out.println(r);
    }
}
