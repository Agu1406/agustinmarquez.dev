package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while recorre del 1 al 50 y muestra solo los multiplos de 5 con if.
 *
 * SOLUCIÓN: Un do-while recorre del 1 al 50; un if comprueba numero % 5 == 0 antes de imprimir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_DoWhileConIfMultiplos_Resuelto {

    public static void main(String[] args) {
        int numero;

        numero = 1;
        do {
            if (numero % 5 == 0) {
                System.out.println(numero);
            }
            numero++;
        } while (numero <= 50);
    }
}
