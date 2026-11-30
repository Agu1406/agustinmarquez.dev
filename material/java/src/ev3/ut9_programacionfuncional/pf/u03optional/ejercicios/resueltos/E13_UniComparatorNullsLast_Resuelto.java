package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// mutable
import java.util.ArrayList;
// Comparator
import java.util.Comparator;
// List
import java.util.List;

/**
 * OBJETIVO: Ordenar cadenas por longitud con null al final. Comparator.nullsLast(byLength). Origen:
 * TPP Hoja3 ej.7.
 *
 * SOLUCIÓN: Ordenar cadenas por longitud con null al final.
 * Salida al ejecutar main:
 * [pf, java, stream, null]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_UniComparatorNullsLast_Resuelto {
    public static void main(String[] args) {
        // lista
        java.util.ArrayList<String> palabras = new java.util.ArrayList<>();
        // datos
        palabras.add("stream"); palabras.add(null); palabras.add("java"); palabras.add("pf");
        // by length
        java.util.Comparator<String> porLongitud = java.util.Comparator.comparing(s -> s.length());
        // nulls last
        palabras.sort(java.util.Comparator.nullsLast(porLongitud));
        // salida
        System.out.println(palabras);
    }
}
