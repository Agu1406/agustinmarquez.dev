package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Crea lista fija con List.of, imprimela, intenta add("z") y captura excepcion
 * imprimiendo "inmutable".
 *
 * SOLUCIÓN: Imprime [x,y], falla add y captura UnsupportedOperationException mostrando inmutable.
 * Conceptos: List.of factory inmutable; Fail-fast en mutacion; Programacion funcional favorece
 * inmutabilidad.
 * Salida al ejecutar main:
 * [x, y]
 * inmutable
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_ListOf_Resuelto {
    public static void main(String[] args) {
        // List.of("x","y") no permite add; intentarlo lanza UnsupportedOperationException.
        List<String> fija = List.of("x", "y");
        // Imprime [x, y] antes de demostrar que la lista no admite modificacion.
        System.out.println(fija);
        // try/catch captura excepcion al mutar lista fija e imprime mensaje inmutable.
        try { fija.add("z"); } catch (UnsupportedOperationException e) { System.out.println("inmutable"); }
    }
}
