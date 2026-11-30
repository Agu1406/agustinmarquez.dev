package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.pendientes;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * OBJETIVO: Ordenar cadenas por longitud con null al final. Comparator.nullsLast(byLength). Origen:
 * TPP Hoja3 ej.7.
 * Salida esperada al ejecutar main:
 * [pf, java, stream, null]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_UniComparatorNullsLast_Pendiente {
    public static void main(String[] args) {
        List<String> palabras = new ArrayList<>();
        palabras.add("stream"); palabras.add(null); palabras.add("java"); palabras.add("pf");
        // TODO: sort nullsLast comparing length
        // TODO: println
    }
}
