package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Obtiene letras unicas sin repetir, en orden de aparicion, e imprime la lista.
 *
 * SOLUCIÓN: Aplica distinct sobre letras repetidas y recolecta [a, b, c]. Conceptos: distinct
 * mantiene orden de encuentro; Sin modificar lista fuente List.of; collect toList materializa.
 * Salida al ejecutar main:
 * [a, b, c]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_Distinct_Resuelto {
    public static void main(String[] args) {
        // Secuencia con duplicados a,b,a,c,b; distinct eliminara repeticiones.
        List<String> letras = List.of("a", "b", "a", "c", "b");
        // distinct() conserva primera aparicion de cada letra segun orden del stream.
        List<String> unicas = letras.stream().distinct().collect(Collectors.toList());
        // Muestra [a, b, c]: tres letras unicas en orden de primera aparicion.
        System.out.println(unicas);
    }
}
