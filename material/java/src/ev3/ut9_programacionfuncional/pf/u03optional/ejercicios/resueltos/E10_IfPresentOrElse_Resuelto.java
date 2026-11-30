package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

/**
 * OBJETIVO: Con dato presente imprime "Valor: PF"; con empty imprime "vacio". Usa ifPresentOrElse
 * en ambos casos.
 *
 * SOLUCIÓN: Primera llamada imprime Valor: PF; segunda con empty imprime vacio. Conceptos:
 * ifPresentOrElse ramas simetricas; Consumer para valor presente; Runnable para caso vacio.
 * Salida al ejecutar main:
 * Valor: PF
 * vacio
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_IfPresentOrElse_Resuelto {
    public static void main(String[] args) {
        // Optional.of("PF") tiene contenido; ifPresentOrElse ejecutara rama presente.
        Optional<String> dato = Optional.of("PF");
        // ifPresentOrElse: Consumer si hay valor, Runnable si Optional esta vacio.
        dato.ifPresentOrElse(v -> System.out.println("Valor: " + v), () -> System.out.println("vacio"));
        // Segunda llamada con Optional.empty() demuestra rama del mensaje vacio.
        Optional.<String>empty().ifPresentOrElse(v -> System.out.println(v), () -> System.out.println("vacio"));
    }
}
