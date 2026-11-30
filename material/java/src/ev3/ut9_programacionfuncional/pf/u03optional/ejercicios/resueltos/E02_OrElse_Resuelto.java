package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

/**
 * OBJETIVO: Crea Optional vacio, obtiene texto con orElse("defecto") e imprimelo.
 *
 * SOLUCIÓN: Optional.empty().orElse("defecto") produce e imprime "defecto". Conceptos: Optional
 * vacio; orElse evalua siempre el argumento (diferencia con orElseGet); Desenvoltura segura.
 * Salida al ejecutar main:
 * defecto
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_OrElse_Resuelto {
    public static void main(String[] args) {
        // Optional.empty() modela contenedor vacio: no hay String presente.
        Optional<String> vacio = Optional.empty();
        // orElse("defecto") desenvuelve o devuelve literal cuando no hay valor.
        String texto = vacio.orElse("defecto");
        // Muestra "defecto" porque el Optional estaba vacio desde el inicio.
        System.out.println(texto);
    }
}
