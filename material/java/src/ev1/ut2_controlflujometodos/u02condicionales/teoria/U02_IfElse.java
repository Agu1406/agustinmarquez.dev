package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * Teoria: {@code if-else} en Java.
 *
 * <p><b>Objetivo:</b> elegir entre dos caminos segun una condicion.</p>
 *
 * <pre>{@code
 * if (condicion) {
 *     // rama A
 * } else {
 *     // rama B
 * }
 * }</pre>
 *
 * <p>Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E11 al E20.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class U02_IfElse {

    public static void main(String[] args) {
        int edad;

        edad = 17;
        if (edad >= 18) {
            System.out.println("Mayor de edad");
        } else {
            System.out.println("Menor de edad");
        }
    }
}
