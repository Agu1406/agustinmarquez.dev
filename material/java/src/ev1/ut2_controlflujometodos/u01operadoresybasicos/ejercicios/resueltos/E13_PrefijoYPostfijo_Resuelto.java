package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Con {@code x = 10} ejecuta y muestra {@code x} e {@code y}
 * después de cada sentencia: {@code y = x++}, {@code y = ++x}, {@code y = x--}
 * y {@code y = --x}.
 *
 *
 * SOLUCIÓN: El postfijo entrega el valor antiguo y el prefijo el nuevo.
 * La secuencia deja los pares (11, 10), (12, 12), (11, 12) y (10, 10).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_PrefijoYPostfijo_Resuelto {
    public static void main(String[] args) {
        int x = 10;
        int y;

        y = x++;
        System.out.println("x=" + x + " y=" + y);
        y = ++x;
        System.out.println("x=" + x + " y=" + y);
        y = x--;
        System.out.println("x=" + x + " y=" + y);
        y = --x;
        System.out.println("x=" + x + " y=" + y);
    }
}
