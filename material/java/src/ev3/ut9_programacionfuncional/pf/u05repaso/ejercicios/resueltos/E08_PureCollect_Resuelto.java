package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Generar lista duplicada funcionalmente sin mutar origen (map *2 + collect). Duplica
 * cada elemento de orig con stream e imprime [4, 8].
 *
 * SOLUCIÓN: Imprime [4,8]; orig sigue [2,4]. Conceptos: Inmutabilidad orig; map numerico; collect
 * toList.
 * Salida al ejecutar main:
 * [4, 8]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_PureCollect_Resuelto {
    public static void main(String[] args) {
        // Lista orig [2,4] permanece intacta; doble es copia transformada.
        List<Integer> orig = List.of(2, 4);
        // map(n->n*2)+collect crea [4,8] sin mutar orig.
        List<Integer> doble = orig.stream().map(numero -> numero * 2).collect(Collectors.toList());
        // Muestra [4, 8]: cada elemento de orig multiplicado por dos.
        System.out.println(doble);
    }
}
