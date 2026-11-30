package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con {@code a = 45} y {@code b = 12}, muestra en decimal
 * {@code a & b}, {@code a | b} y {@code a ^ b}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> 45 es {@code 00101101} y 12 es {@code 00001100}. {@code &} deja los bits comunes,
 * {@code |} los junta y {@code ^} deja los distintos. Salen 12, 45 y 33.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E34_AndOrXor_Resuelto {
    public static void main(String[] args) {
        int a = 45;
        int b = 12;

        System.out.println(a & b);
        System.out.println(a | b);
        System.out.println(a ^ b);
    }
}
