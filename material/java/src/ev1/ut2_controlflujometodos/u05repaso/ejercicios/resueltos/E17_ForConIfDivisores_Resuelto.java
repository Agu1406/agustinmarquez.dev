package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un for recorre del 1 al numero 12 y muestra sus divisores con if.
 *
 * SOLUCIÓN: Un for prueba cada posible divisor de 1 a numero; un if con numero % divisor == 0 imprime los que dividen exacto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E17_ForConIfDivisores_Resuelto {

    public static void main(String[] args) {
        int numero;
        int divisor;

        numero = 12;

        System.out.println("Divisores de " + numero + ":");
        for (divisor = 1; divisor <= numero; divisor++) {
            if (numero % divisor == 0) {
                System.out.println(divisor);
            }
        }
    }
}
