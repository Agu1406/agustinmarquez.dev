package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while cuenta del 10 al 1 y muestra solo los numeros mayores que 5.
 *
 * SOLUCIÓN: Un do-while parte de 10 y resta 1 por vuelta; un if imprime solo cuando numero > 5. La condicion numero >= 1 corta el bucle.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_DoWhileConIf_Resuelto {

    public static void main(String[] args) {
        int numero;

        numero = 10;
        do {
            if (numero > 5) {
                System.out.println(numero);
            }
            numero--;
        } while (numero >= 1);
    }
}
