package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

/**
 * Teoria: recursion funcional (PDF diapos 37).
 *
 * Que es: resolver un problema describiendo el caso base y el caso recursivo (el problema
 * se reduce a una version mas pequena del mismo problema). En programacion funcional pura
 * sustituye a muchos bucles while y for.
 *
 * Por que se usa: da expresividad sobre estructuras recursivas (arboles, listas enlazadas
 * conceptuales) y definiciones matematicas directas (factorial, fibonacci).
 *
 * En Java frente a Haskell: Java no garantiza la optimizacion de llamadas en cola (TCO).
 * Una recursion muy profunda puede lanzar StackOverflowError. Para n grande usa un bucle
 * o un stream.
 *
 * Ejemplo: factorial y suma de un array por recursion con indice.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_RecursionFuncional {

    public static int factorial(int numero) {
        if (numero <= 1) {
            return 1;
        }
        return numero * factorial(numero - 1);
    }

    public static int sumaLista(int[] numeros, int indice) {
        if (indice >= numeros.length) {
            return 0;
        }
        return numeros[indice] + sumaLista(numeros, indice + 1);
    }

    public static void main(String[] args) {
        int[] numeros;

        numeros = new int[] {1, 2, 3, 4};

        System.out.println("factorial(5): " + factorial(5));
        System.out.println("sumaLista: " + sumaLista(numeros, 0));
    }
}
