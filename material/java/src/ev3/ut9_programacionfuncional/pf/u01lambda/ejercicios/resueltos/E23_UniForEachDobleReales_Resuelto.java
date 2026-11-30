package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// List.of
import java.util.List;

/**
 * OBJETIVO: forEach imprime el doble de cada Double. Una linea por valor. Origen: sesion1 ej.10.
 *
 * SOLUCIÓN: forEach imprime el doble de cada Double.
 * Salida al ejecutar main:
 * 2.0
 * 5.0
 * 6.4
 * 9.6
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E23_UniForEachDobleReales_Resuelto {
    public static void main(String[] args) {
        // lista
        java.util.List<Double> reals = java.util.List.of(1.0, 2.5, 3.2, 4.8);
        // doble
        reals.forEach(x -> System.out.println(x * 2));
    }
}
