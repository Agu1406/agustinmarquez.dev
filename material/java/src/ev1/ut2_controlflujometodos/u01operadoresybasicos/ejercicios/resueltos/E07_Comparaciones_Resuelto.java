package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con {@code a = 12} y {@code b = 20}, muestra el resultado de {@code ==},
 * {@code !=}, {@code <}, {@code >}, {@code <=} y {@code >=}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Cada comparación produce un {@code boolean}.
 * Salen false, true, true, false, true y false.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E07_Comparaciones_Resuelto {
    public static void main(String[] args) {
        int a = 12;
        int b = 20;

        System.out.println("a == b -> " + (a == b));
        System.out.println("a != b -> " + (a != b));
        System.out.println("a < b  -> " + (a < b));
        System.out.println("a > b  -> " + (a > b));
        System.out.println("a <= b -> " + (a <= b));
        System.out.println("a >= b -> " + (a >= b));
    }
}
