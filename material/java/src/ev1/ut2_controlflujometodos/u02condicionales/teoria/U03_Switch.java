package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * Teoria: {@code switch} clasico en Java.
 *
 * Objetivo: comparar una expresion con varios valores constantes (casos)
 * sin encadenar muchos {@code if-else}. Cada {@code case} termina en {@code break}.
 *
 * Primero menu {@code int} con suma, resta y multiplicacion; luego menu {@code char}
 * con las mismas operaciones.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E21 al E30.
 * La version con flechas esta en {@link U04_SwitchExpresion}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_Switch {

    public static void main(String[] args) {
        int opcionEntera;
        int numeroA;
        int numeroB;
        int resultadoEntero;
        char opcionChar;

        numeroA = 12;
        numeroB = 4;

        System.out.println("\nSwitch int: [1] Sumar [2] Restar [3] Multiplicar");
        opcionEntera = 2;
        switch (opcionEntera) {
        case 1:
            resultadoEntero = numeroA + numeroB;
            System.out.println(numeroA + " + " + numeroB + " = " + resultadoEntero);
            break;
        case 2:
            resultadoEntero = numeroA - numeroB;
            System.out.println(numeroA + " - " + numeroB + " = " + resultadoEntero);
            break;
        case 3:
            resultadoEntero = numeroA * numeroB;
            System.out.println(numeroA + " * " + numeroB + " = " + resultadoEntero);
            break;
        default:
            System.out.println("Opcion int no valida");
            break;
        }

        System.out.println("\nSwitch char: a sumar, b restar, c multiplicar");
        opcionChar = 'c';
        switch (opcionChar) {
        case 'a':
            resultadoEntero = numeroA + numeroB;
            System.out.println("Suma: " + resultadoEntero);
            break;
        case 'b':
            resultadoEntero = numeroA - numeroB;
            System.out.println("Resta: " + resultadoEntero);
            break;
        case 'c':
            resultadoEntero = numeroA * numeroB;
            System.out.println("Multiplicacion: " + resultadoEntero);
            break;
        default:
            System.out.println("Letra no valida");
            break;
        }
    }
}
