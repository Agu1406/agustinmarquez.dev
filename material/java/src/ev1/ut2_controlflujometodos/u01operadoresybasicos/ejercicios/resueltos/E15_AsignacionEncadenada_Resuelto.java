package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Asigna el valor 9 a {@code a}, {@code b} y {@code c} en una sola sentencia
 * y muestra las tres variables.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code a = b = c = 9} se evalúa de derecha a izquierda: {@code c} recibe 9,
 * la asignación vale 9 y ese valor pasa a {@code b} y después a {@code a}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E15_AsignacionEncadenada_Resuelto {
    public static void main(String[] args) {
        int a;
        int b;
        int c;

        a = b = c = 9;
        System.out.println(a + " " + b + " " + c);
    }
}
