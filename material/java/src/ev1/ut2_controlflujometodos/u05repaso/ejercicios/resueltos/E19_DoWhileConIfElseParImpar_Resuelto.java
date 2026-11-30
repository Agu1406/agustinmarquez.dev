package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while recorre del 1 al 18 y muestra si cada numero es par o impar con if-else.
 *
 * SOLUCIÓN: Un do-while recorre del 1 al 18; un if-else con numero % 2 == 0 elige entre par e impar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E19_DoWhileConIfElseParImpar_Resuelto {

    public static void main(String[] args) {
        int numero;

        numero = 1;
        do {
            if (numero % 2 == 0) {
                System.out.println(numero + " par");
            } else {
                System.out.println(numero + " impar");
            }
            numero++;
        } while (numero <= 18);
    }
}
