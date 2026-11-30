package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * Teoria: {@code if-else} en Java.
 *
 * Objetivo: elegir entre dos caminos segun una condicion.
 *
 * {@code
 * if (condicion) {
 *     // rama A
 * } else {
 *     // rama B
 * }
 * }
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E11 al E20.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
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
