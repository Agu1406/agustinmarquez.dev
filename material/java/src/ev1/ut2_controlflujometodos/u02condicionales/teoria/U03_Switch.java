package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * Teoria: {@code switch} clasico en Java.
 *
 * <p><b>Objetivo:</b> comparar una expresion con varios valores constantes (casos)
 * sin encadenar muchos {@code if-else}. Cada {@code case} termina en {@code break};
 * sin {@code break}, la ejecucion sigue en el {@code case} de debajo.</p>
 *
 * <pre>{@code
 * switch (variable) {
 *     case valor1:
 *         break;
 *     default:
 * }
 * }</pre>
 *
 * <p>Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E21 al E30.
 * La version con flechas esta en {@link U04_SwitchExpresion}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class U03_Switch {

    public static void main(String[] args) {
        int dia;

        dia = 3;
        switch (dia) {
            case 1:
                System.out.println("Lunes");
                break;
            case 2:
                System.out.println("Martes");
                break;
            case 3:
                System.out.println("Miercoles");
                break;
            default:
                System.out.println("Otro dia");
        }
    }
}
